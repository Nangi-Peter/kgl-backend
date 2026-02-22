const express = require('express');
const Sale = require('../models/Sale');
const { auth, authorize } = require('../middleware/auth');
const { cashSaleValidation, creditSaleValidation, validate } = require('../utils/validation');

const router = express.Router();

/**
 * @swagger
 * /sales/cash:
 *   post:
 *     summary: Record a cash sale (Sales Agent only)
 *     tags: [Sales]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - produceName
 *               - tonnage
 *               - amountPaid
 *               - buyerName
 *               - salesAgentName
 *               - date
 *               - time
 *             properties:
 *               produceName:
 *                 type: string
 *                 example: "Maize"
 *               tonnage:
 *                 type: number
 *                 example: 50
 *               amountPaid:
 *                 type: number
 *                 example: 150000
 *               buyerName:
 *                 type: string
 *                 example: "Jane Smith"
 *               salesAgentName:
 *                 type: string
 *                 example: "Agent1"
 *               date:
 *                 type: string
 *                 format: date
 *                 example: "2025-11-06"
 *               time:
 *                 type: string
 *                 example: "14:00"
 *     responses:
 *       201:
 *         description: Cash sale recorded successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Sales Agent access only
 */
router.post(
  '/cash', 
  auth, 
  authorize(['Sales Agent']), 
  cashSaleValidation, 
  validate,
  async (req, res) => {
    try {
      const sale = new Sale({ ...req.body, saleType: 'cash' });
      await sale.save();
      
      res.status(201).json({
        success: true,
        message: 'Cash sale recorded successfully',
        data: sale
      });
    } catch (error) {
      console.error('Cash sale error:', error);
      res.status(500).json({ error: 'Server error during cash sale' });
    }
  }
);

/**
 * @swagger
 * /sales/credit:
 *   post:
 *     summary: Record a credit/deferred sale (Sales Agent only)
 *     tags: [Sales]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - buyerName
 *               - nationalId
 *               - location
 *               - contacts
 *               - amountDue
 *               - salesAgentName
 *               - dueDate
 *               - produceName
 *               - tonnage
 *               - dispatchDate
 *               - date
 *               - time
 *             properties:
 *               buyerName:
 *                 type: string
 *                 example: "Robert Kato"
 *               nationalId:
 *                 type: string
 *                 example: "CM123456789ABC"
 *               location:
 *                 type: string
 *                 example: "Kampala"
 *               contacts:
 *                 type: string
 *                 example: "+256701234567"
 *               amountDue:
 *                 type: number
 *                 example: 500000
 *               salesAgentName:
 *                 type: string
 *                 example: "Agent2"
 *               dueDate:
 *                 type: string
 *                 format: date
 *                 example: "2025-12-31"
 *               produceName:
 *                 type: string
 *                 example: "Beans"
 *               tonnage:
 *                 type: number
 *                 example: 100
 *               dispatchDate:
 *                 type: string
 *                 format: date
 *                 example: "2025-11-06"
 *               date:
 *                 type: string
 *                 format: date
 *                 example: "2025-11-06"
 *               time:
 *                 type: string
 *                 example: "16:30"
 *     responses:
 *       201:
 *         description: Credit sale recorded successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Sales Agent access only
 */
router.post(
  '/credit', 
  auth, 
  authorize(['Sales Agent']), 
  creditSaleValidation, 
  validate,
  async (req, res) => {
    try {
      const sale = new Sale({ ...req.body, saleType: 'credit' });
      await sale.save();
      
      res.status(201).json({
        success: true,
        message: 'Credit sale recorded successfully',
        data: sale
      });
    } catch (error) {
      console.error('Credit sale error:', error);
      res.status(500).json({ error: 'Server error during credit sale' });
    }
  }
);

/**
 * @swagger
 * /sales:
 *   get:
 *     summary: Get all sales (Sales Agent only)
 *     tags: [Sales]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all sales
 *       403:
 *         description: Forbidden
 */
router.get('/', auth, authorize(['Sales Agent']), async (req, res) => {
  try {
    const sales = await Sale.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: sales.length,
      data: sales
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;