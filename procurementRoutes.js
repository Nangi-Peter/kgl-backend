const express = require('express');
const Procurement = require('../models/Procurement');
const { auth, authorize } = require('../middleware/auth');
const { procurementValidation, validate } = require('../utils/validation');

const router = express.Router();

/**
 * @swagger
 * /procurement:
 *   post:
 *     summary: Record a new procurement (Manager only)
 *     tags: [Procurement]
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
 *               - produceType
 *               - date
 *               - time
 *               - tonnage
 *               - cost
 *               - dealerName
 *               - branch
 *               - contact
 *               - sellingPrice
 *             properties:
 *               produceName:
 *                 type: string
 *                 example: "Fresh Maize"
 *               produceType:
 *                 type: string
 *                 example: "Cereal"
 *               date:
 *                 type: string
 *                 format: date
 *                 example: "2025-11-06"
 *               time:
 *                 type: string
 *                 example: "10:30"
 *               tonnage:
 *                 type: number
 *                 example: 150
 *               cost:
 *                 type: number
 *                 example: 250000
 *               dealerName:
 *                 type: string
 *                 example: "John Doe Farm"
 *               branch:
 *                 type: string
 *                 enum: [Maganjo, Matugga]
 *                 example: "Maganjo"
 *               contact:
 *                 type: string
 *                 example: "+256712345678"
 *               sellingPrice:
 *                 type: number
 *                 example: 300000
 *     responses:
 *       201:
 *         description: Procurement recorded successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Manager access only
 */
router.post(
  '/', 
  auth, 
  authorize(['Manager']), 
  procurementValidation, 
  validate,
  async (req, res) => {
    try {
      const procurement = new Procurement(req.body);
      await procurement.save();
      
      res.status(201).json({
        success: true,
        message: 'Procurement recorded successfully',
        data: procurement
      });
    } catch (error) {
      console.error('Procurement error:', error);
      res.status(500).json({ error: 'Server error during procurement' });
    }
  }
);

/**
 * @swagger
 * /procurement:
 *   get:
 *     summary: Get all procurements (Manager only)
 *     tags: [Procurement]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all procurements
 *       403:
 *         description: Forbidden
 */
router.get('/', auth, authorize(['Manager']), async (req, res) => {
  try {
    const procurements = await Procurement.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: procurements.length,
      data: procurements
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;