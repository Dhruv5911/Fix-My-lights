import twilio from 'twilio';

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const twilioPhone = process.env.TWILIO_PHONE_NUMBER;

const client = twilio(accountSid, authToken);

export const sendSMS = async (to: string, message: string): Promise<void> => {
  try {
    // Format phone number (add +91 for India if not present)
    const formattedPhone = to.startsWith('+') ? to : `+91${to}`;

    await client.messages.create({
      body: message,
      from: twilioPhone,
      to: formattedPhone
    });

    console.log(`SMS sent to ${formattedPhone}`);
  } catch (error: any) {
    console.error('SMS Error:', error.message);
    // Don't throw error, just log it
  }
};

export const sendOTP = async (phone: string, otp: string): Promise<void> => {
  const message = `Your Fix My Lights OTP is: ${otp}. Valid for 10 minutes.`;
  await sendSMS(phone, message);
};
