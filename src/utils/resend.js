const { Resend } = require('resend');
const { renderEmail } = require('./emailTemplate');

const resend = new Resend(process.env.RESEND_KEY);

const sendEmailTest = async () => {
  try {
    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM,
      to: process.env.EMAIL_TEST_TO,
      subject: 'Resend test from Sazona',
      html: '<strong>it works!</strong>',
    });
    if (error) {
      console.error('Resend error:', error);
      return res.status(502).json({ error: error.message });
    }

    return ({ message: 'Email sent', id: data.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to send test email' });
  }
}

const sendEmailForgetPassword = async (email, confirmUrl) => {
  try {
    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM,
      to: email,
      subject: 'Reset password at Sazona',
      html: `Click the link below to reset your password :\n\n${confirmUrl}\n\nThis link expires in ${process.env.CONFIRMATION_TOKEN_EXPIRY_MINUTES || 30} minutes.`,
    });
    if (error) {
      console.error('Resend error:', error);
      return error;
    }

    return ({ message: 'Email sent', id: data.id });
  } catch (error) {
    console.error(error);
    return error;
  }
}

const sendConfirmationEmail = async (email, confirmUrl) => {

  const minutes = process.env.CONFIRMATION_TOKEN_EXPIRY_MINUTES || 30;
  try {
    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM,
      to: email,
      subject: 'Confirm your Sazona account',
      html: renderEmail({
        preheader: 'Confirm your account to finish signing up.',
        heading: 'Confirm to create your Sazone account',
        paragraphs: ['Click the button below to finish creating your vendor account.'],
        button: { label: 'Confirm account', url: confirmUrl },
        footer: `This link expires in ${minutes} minutes. If you didn't sign up, you can ignore this email.`,
      })
      
      
    });
    
    if (error) {
      console.error('Resend error registration email:', error);
      return error;
    }
    
    return ({ message: 'Email sent', id: data.id });
  } catch (error) {
    console.error(error);
    return error;
  }
}

// `<p>Click the link below to confirm your account and finish signing up:</p><p><a href="${confirmUrl}">${confirmUrl}</a></p><p>This link expires in ${process.env.CONFIRMATION_TOKEN_EXPIRY_MINUTES || 30} minutes.</p>`,
const sendVerificationEmail = async (toEmail, code) => {
  try {
    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM,
      to: toEmail,
      subject: 'Confirm your order',
      html: renderEmail({
        heading: 'Your verification code',
        paragraphs: [
          'Enter this code to confirm your order:',
          `<span style="font-size:32px;font-weight:600;letter-spacing:6px;">${code}</span>`,
        ],
      })
    });

    if (error) {
      console.error('Resend error verification email:', error);
      return error;
    }

    return ({ message: 'Email sent', id: data.id });
  } catch (error) {
    console.error(error);
    return error;
  }

}

module.exports = { sendEmailTest, sendEmailForgetPassword, sendConfirmationEmail, sendVerificationEmail };