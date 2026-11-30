/**
 * Site configuration.
 * ---------------------------------------------------------------
 * The email address also appears as plain text in the HTML pages.
 * To change it, use your editor's "find & replace in all files" for:
 *   james@maxbondtech.com
 */
window.MAXBOND_CONFIG = {
  company: 'Maxbond Technology',
  email: 'james@maxbondtech.com',

  /**
   * Contact form
   * -------------------------------------------------------------
   * Leave `endpoint` empty and the form falls back to opening the
   * visitor's email app with a pre-filled message (mailto:).
   *
   * Web3Forms  (https://web3forms.com)
   *   endpoint: 'https://api.web3forms.com/submit',
   *   extraFields: { access_key: 'YOUR_ACCESS_KEY' }
   *
   * Formspree  (https://formspree.io)
   *   endpoint: 'https://formspree.io/f/YOUR_FORM_ID',
   *   extraFields: {}
   */
  form: {
    endpoint: '',
    extraFields: {},
    subject: 'New enquiry from maxbondtech.com',
  },
};
