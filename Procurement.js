const mongoose = require('mongoose');

const procurementSchema = new mongoose.Schema(
  {
    produceName: { 
      type: String, 
      required: [true, 'Produce name is required'], 
      trim: true,
      match: [/^[a-zA-Z0-9\s]+$/, 'Produce name must be alphanumeric']
    },
    produceType: { 
      type: String, 
      required: [true, 'Produce type is required'], 
      trim: true,
      minlength: [2, 'Produce type must be at least 2 characters'],
      match: [/^[a-zA-Z\s]+$/, 'Produce type must contain only alphabetic characters']
    },
    date: { 
      type: Date, 
      required: [true, 'Date is required']
    },
    time: { 
      type: String, 
      required: [true, 'Time is required'],
      match: [/^([01]\d|2[0-3]):([0-5]\d)$/, 'Time must be in HH:MM format']
    },
    tonnage: { 
      type: Number, 
      required: [true, 'Tonnage is required'],
      min: [100, 'Tonnage must be at least 100 kg']
    },
    cost: { 
      type: Number, 
      required: [true, 'Cost is required'],
      min: [10000, 'Cost must be at least 10,000 UgX']
    },
    dealerName: { 
      type: String, 
      required: [true, 'Dealer name is required'], 
      trim: true,
      minlength: [2, 'Dealer name must be at least 2 characters']
    },
    branch: { 
      type: String, 
      required: [true, 'Branch is required'], 
      enum: {
        values: ['Maganjo', 'Matugga'],
        message: 'Branch must be either Maganjo or Matugga'
      }
    },
    contact: { 
      type: String, 
      required: [true, 'Contact is required'],
      // UPDATED: Ugandan phone format (+256 7XX 123456)
      match: [/^\+2567\d{8}$/, 'Contact must be a valid Ugandan number: +2567XXXXXXXX']
    },
    sellingPrice: { 
      type: Number, 
      required: [true, 'Selling price is required'],
      min: [0, 'Selling price cannot be negative']
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Procurement', procurementSchema);