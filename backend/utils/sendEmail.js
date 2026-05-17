const nodemailer = require("nodemailer");

const sendEmail = async (
  email,
  subject,
  text
) => {

  try {

    const transporter =
      nodemailer.createTransport({

        service: "gmail",

        auth: {
          user: process.env.EMAIL_USER,

          pass: process.env.EMAIL_PASS,
        },

      });

    const mailOptions = {

      from: process.env.EMAIL_USER,

      to:"taniyapatel0906@gmail.com",

      subject,

      text,

    };

    await transporter.sendMail(
      mailOptions
    );

    console.log("Email Sent");

  } catch (error) {

    console.log(error);

  }

};

module.exports = sendEmail;