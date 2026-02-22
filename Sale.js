const mongoose = require('mongoose');

const saleSchema = new mongoose.Schema(
  {
    saleType: { 
      type: String, 
      required: [true, 'Sale type is required'], 
      enum: {
        values: ['cash', 'credit'],
        message: 'Sale type must be cash or credit'
      }
    },

    // Common fields
    produceName: { 
      type: String, 
      required: [true, 'Produce name is required'] 
    },
    tonnage: { 
      type: Number, 
      required: [true, 'Tonnage is required'],
      min: [1, 'Tonnage must be at least 1 kg']
    },
    salesAgentName: { 
      type: String, 
      required: [true, 'Sales agent name is required'], 
      trim: true,
      minlength: [2, 'Sales agent name must be at least 2 characters']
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

    // Cash sale fields
    amountPaid: { 
      type: Number,
      min: [10000, 'Amount paid must be at least 10,000 UgX']
    },
    buyerName: { 
      type: String, 
      trim: true,
      minlength: [2, 'Buyer name must be at least 2 characters']
    },

    // Credit sale fields
    nationalId: { 
      type: String,
      // UPDATED: Ugandan NIN format (14 characters: CM or CF followed by numbers)
      match: [/^(CM|CF|cm|cf)[0-9A-Z]{12}$/, 'NIN must be 14 characters: CM/CF + 12 alphanumeric']
    },
    location: { 
      type: String, 
      trim: true,
      minlength: [2, 'Location must be at least 2 characters']
    },
    contacts: { 
      type: String,
      match: [/^\+2567\d{8}$/, 'Contact must be a valid Ugandan number: +2567XXXXXXXX']
    },
    amountDue: { 
      type: Number,
      min: [10000, 'Amount due must be at least 10,000 UgX']
    },
    dueDate: { type: Date },
    dispatchDate: { type: Date }
  },
  { timestamps: true }
);

// Validate cash vs credit fields
saleSchema.pre('save', function(next) {
  if (this.saleType === 'cash') {
    if (!this.amountPaid || !this.buyerName) {
      return next(new Error('Cash sales require amountPaid and buyerName'));
    }
  } else if (this.saleType === 'credit') {
    if (!this.nationalId || !this.location || !this.contacts || !this.amountDue || !this.dueDate || !this.dispatchDate) {
      return next(new Error('Credit sales require all credit-specific fields'));
    }
  }
  next();
});

module.exports = mongoose.model('Sale', saleSchema);