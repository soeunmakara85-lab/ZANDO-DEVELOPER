import React from 'react';

function Footer() {
  return (
    <footer style={styles.footerContainer}>
      <div style={styles.contentWrapper}>
        
        {/* Column 1: ZANDO App */}
        <div style={styles.column}>
          <h3 style={styles.heading}>ZANDO App</h3>
          <div style={styles.appContainer}>
            {/* QR Code Placeholder */}
            <div style={styles.qrCodeBox}>
               {/* --- PLACE YOUR QR CODE IMAGE HERE --- */}
               <img 
                 src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=ZandoApp" 
                 alt="QR Code" 
                 style={styles.imageFill} 
               />
            </div>
            
            {/* Store Buttons */}
            <div style={styles.storeButtons}>
              {/* Google Play */}
              <div style={styles.storeBtn}>
                {/* --- PLACE YOUR GOOGLE PLAY BUTTON IMAGE HERE --- */}
                <div style={styles.storeBtnContent}>
                  <span style={styles.playIcon}>▶</span>
                  <div style={styles.btnTextWrapper}>
                    <span style={styles.btnSmallText}>GET IT ON</span>
                    <span style={styles.btnLargeText}>Google Play</span>
                  </div>
                </div>
              </div>
              {/* App Store */}
              <div style={styles.storeBtn}>
                {/* --- PLACE YOUR APP STORE BUTTON IMAGE HERE --- */}
                <div style={styles.storeBtnContent}>
                  <span style={styles.appleIcon}></span>
                  <div style={styles.btnTextWrapper}>
                    <span style={styles.btnSmallText}>Download on the</span>
                    <span style={styles.btnLargeText}>App Store</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Column 2: Customer Care */}
        <div style={styles.column}>
          <h3 style={styles.heading}>Customer Care</h3>
          <ul style={styles.list}>
            <li style={styles.listItem}>Help Center</li>
            <li style={styles.listItem}>Find a Store</li>
            <li style={styles.listItem}>Privacy Policy</li>
            <li style={styles.listItem}>Return & Exchange</li>
            <li style={styles.listItem}>Membership & Benefits</li>
          </ul>
        </div>

        {/* Column 3: Get in Touch */}
        <div style={styles.column}>
          <h3 style={styles.heading}>Get in Touch</h3>
          <ul style={styles.list}>
            <li style={styles.listItem}>+855 81 999 716 (Smart)</li>
            <li style={styles.listItem}>+855 61 330 330 (Cellcard)</li>
            <li style={styles.listItem}>customer.care@zandokh.com</li>
            <li style={styles.listItem}>Customer Support (Telegram)</li>
            <li style={styles.listItem}>ZANDO Career (Telegram)</li>
          </ul>
        </div>

        {/* Column 4: Follow Us */}
        <div style={styles.column}>
          <h3 style={styles.heading}>Follow Us</h3>
          <ul style={styles.list}>
            <li style={styles.listItem}>Facebook</li>
            <li style={styles.listItem}>Instagram</li>
            <li style={styles.listItem}>TikTok</li>
            <li style={styles.listItem}>Youtube</li>
          </ul>
        </div>

        {/* Column 5: Payment Methods */}
        <div style={styles.column}>
          <h3 style={styles.heading}>Payment Methods</h3>
          <div style={styles.paymentGrid}>
            {/* --- PLACE YOUR PAYMENT LOGO IMAGES HERE --- */}
            {/* Example of using images: <img src="/images/aba.png" style={styles.paymentImg} /> */}
            
            {/* Using colored divs as placeholders to match the screenshot visually */}
            <div style={{...styles.paymentLogo, backgroundColor: '#1B689F'}}>ABA</div>
            <div style={{...styles.paymentLogo, backgroundColor: '#D32F2F'}}>KHQR</div>
            <div style={{...styles.paymentLogo, backgroundColor: '#1A1F71', width: '40px'}}>VISA</div>
            <div style={{...styles.paymentLogo, backgroundColor: '#EB001B', borderRadius: '50%', width: '24px', height: '24px', marginRight: '-15px', zIndex: 2}}></div>
            <div style={{...styles.paymentLogo, backgroundColor: '#F79E1B', borderRadius: '50%', width: '24px', height: '24px', zIndex: 1, marginRight: '5px'}}></div>
            
            <div style={{...styles.paymentLogo, backgroundColor: '#002D72'}}>UnionPay</div>
            <div style={{...styles.paymentLogo, backgroundColor: '#8CC63F'}}>Wing</div>
            <div style={{...styles.paymentLogo, backgroundColor: '#ffffff', color: '#000'}}>COD</div>
            
            <div style={styles.paymentText}>Cash on Delivery</div>
            <div style={{...styles.paymentLogo, backgroundColor: '#fff', color: '#000', border: '1px solid #ccc'}}>Bank</div>
            <div style={styles.paymentText}>Bank Transfer</div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Section */}
      <div style={styles.bottomBar}>
        <p style={styles.copyrightText}>© 2015 - 2026 Zando. All rights reserved.</p>
      </div>

      {/* Floating Scroll to Top Button (Bottom Right) */}
      <div style={styles.scrollToTop}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 15l-6-6-6 6"/>
        </svg>
      </div>
    </footer>
  );
}

// --- STYLES ---
const styles = {
  footerContainer: {
    backgroundColor: '#121212', // Dark black background
    color: '#ffffff',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    padding: '60px 40px 20px 40px',
    position: 'relative',
  },
  contentWrapper: {
    maxWidth: '1400px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '40px',
  },
  column: {
    flex: '1 1 200px', // Allows columns to grow/shrink
    minWidth: '200px',
  },
  heading: {
    fontSize: '16px',
    fontWeight: '700',
    marginBottom: '24px',
    marginTop: 0,
    color: '#ffffff',
  },
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  listItem: {
    fontSize: '14px',
    color: '#e0e0e0',
    cursor: 'pointer',
  },
  // App Column specifics
  appContainer: {
    display: 'flex',
    gap: '12px',
    alignItems: 'flex-start',
  },
  qrCodeBox: {
    width: '80px',
    height: '80px',
    backgroundColor: '#fff',
    padding: '4px',
    borderRadius: '4px',
  },
  imageFill: {
    width: '100%',
    height: '100%',
    objectFit: 'contain',
  },
  storeButtons: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  storeBtn: {
    backgroundColor: '#000',
    border: '1px solid #fff',
    borderRadius: '6px',
    padding: '6px 10px',
    width: '120px',
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
  },
  storeBtnContent: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  playIcon: {
    fontSize: '18px',
  },
  appleIcon: {
    fontSize: '24px',
    lineHeight: 1,
  },
  btnTextWrapper: {
    display: 'flex',
    flexDirection: 'column',
  },
  btnSmallText: {
    fontSize: '9px',
    textTransform: 'uppercase',
    lineHeight: 1,
  },
  btnLargeText: {
    fontSize: '14px',
    fontWeight: '600',
    lineHeight: 1.2,
  },
  // Payment Methods specifics
  paymentGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    alignItems: 'center',
    maxWidth: '300px',
  },
  paymentLogo: {
    height: '24px',
    padding: '0 6px',
    borderRadius: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '11px',
    fontWeight: 'bold',
    color: '#fff',
  },
  paymentText: {
    fontSize: '11px',
    color: '#e0e0e0',
  },
  // Bottom Copyright
  bottomBar: {
    maxWidth: '1400px',
    margin: '60px auto 0 auto',
    borderTop: 'none',
    textAlign: 'center',
  },
  copyrightText: {
    fontSize: '12px',
    color: '#e0e0e0',
    margin: 0,
  },
  // Floating Button
  scrollToTop: {
    position: 'absolute',
    bottom: '40px',
    right: '40px',
    width: '36px',
    height: '36px',
    backgroundColor: '#f5f5f5',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
  },
};

export default Footer;