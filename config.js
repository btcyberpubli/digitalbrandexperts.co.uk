// Harrison Brand Experts Ltd - Configuration
// Central configuration file for easy updates

const CONFIG = {
  // Business Information
  businessName: 'Harrison Brand Experts Ltd',
  businessAddress: '47 Great Marlborough Street, Soho, London, W1F 7JP, United Kingdom',
  businessPhone: '+44 20 7960 8700',
  businessEmail: 'info@digitalbrandexperts.co.uk',
  businessWebsite: 'digitalbrandexperts.co.uk',
  
  // Colour Palette
  colours: {
    darkNavy: '#0F1E2E',
    white: '#FFFFFF',
    energyOrange: '#F47A2A',
    lightGrey: '#F5F5F5',
    darkGrey: '#333333',
    borderGrey: '#E0E0E0'
  },
  
  // Business Hours
  businessHours: {
    monday: '08:00 - 18:00',
    tuesday: '08:00 - 18:00',
    wednesday: '08:00 - 18:00',
    thursday: '08:00 - 18:00',
    friday: '08:00 - 18:00',
    saturday: 'Closed',
    sunday: 'Closed'
  },
  
  // Company Registration
  companyRegistration: {
    companyNumber: '13142857',
    companyHouseURL: 'https://beta.companieshouse.gov.uk',
    businessType: 'Limited Company',
    incorporationDate: '2019'
  }
};

// Function to insert phone number across the site
function getPhoneNumber() {
  return CONFIG.businessPhone;
}

// Function to insert email across the site
function getEmail() {
  return CONFIG.businessEmail;
}

// Function to insert business name across the site
function getBusinessName() {
  return CONFIG.businessName;
}

// Function to insert business address across the site
function getBusinessAddress() {
  return CONFIG.businessAddress;
}
