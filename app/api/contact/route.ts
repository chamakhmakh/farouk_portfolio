import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json(); // Parse the request body as JSON

    if (!name || !email || !message) {
      return new Response("Missing required firelds", { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: `New message from ${name}`,
      html: `
        <div style="
          background-color:#0a0a0a;
          padding:40px;
          font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;
        ">
          <div style="
            max-width:600px;
            margin:0 auto;
            background:#111;
            border:1px solid rgba(255,255,255,0.08);
            border-radius:12px;
            padding:32px;
            color:#e5e5e5;
          ">

            <p style="
              font-size:12px;
              letter-spacing:0.2em;
              text-transform:uppercase;
              color:#6366f1;
              margin:0 0 12px;
            ">
              New Portfolio Message
            </p>

            <h2 style="
              font-size:24px;
              font-weight:600;
              margin:0 0 24px;
              color:#ffffff;
            ">
              Someone reached out 👋
            </h2>

            <div style="margin-bottom:24px;">
              <p style="margin:0 0 8px; font-size:14px;">
                <strong style="color:#ffffff;">Name</strong><br/>
                ${name}
              </p>

              <p style="margin:0 0 8px; font-size:14px;">
                <strong style="color:#ffffff;">Email</strong><br/>
                <a href="mailto:${email}" style="color:#a5b4fc; text-decoration:none;">
                  ${email}
                </a>
              </p>
            </div>

            <div style="
              padding:20px;
              background:#0b0b0b;
              border:1px solid rgba(255,255,255,0.06);
              border-radius:8px;
              font-size:14px;
              line-height:1.6;
              color:#d4d4d4;
            ">
              ${message.replace(/\n/g, "<br/>")}
            </div>

            <hr style="
              margin:32px 0;
              border:none;
              border-top:1px solid rgba(255,255,255,0.08);
            "/>

            <p style="
              font-size:12px;
              color:#737373;
              margin:0;
            ">
              You can reply directly to this email to respond.
            </p>

          </div>
        </div>
      `,
    });

    return new Response("Email sent", { status: 200 });
  } catch (error) {
    console.error("Error sending email:", error);
    return new Response("Error sending email", { status: 500 });
  }
}
