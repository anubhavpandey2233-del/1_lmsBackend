const twilio = require('twilio');

const client = new twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

// https://www.twilio.com/en-us/blog/developers/tutorials/product/send-text-in-javascript-node-in-30-seconds-html

const twilloMailer = async (to, from, msg) => {
    try {
       const response= await client.messages.create({
            from: from,
            to: to,
            body: msg
        });

        return response
    } catch (error) {
       
        throw new Error("Otp sent failed" + error)
        
    }
}

module.exports = twilloMailer