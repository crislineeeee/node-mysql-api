import nodemailer from 'nodemailer';
import config from '../config.json';

export default async function sendEmail({ to, subject, html, from = config.emailFrom }: any) {
    const smtpOptions = (config as any).smtpOptions || (config as any).smtOptions;
    let transporter: any;
    let info: any;

    if (smtpOptions && smtpOptions.host && smtpOptions.host.includes('ethereal.email')) {
        const testAccount = await nodemailer.createTestAccount();
        transporter = nodemailer.createTransport({
            host: 'smtp.ethereal.email',
            port: 587,
            auth: {
                user: testAccount.user,
                pass: testAccount.pass
            }
        });
        console.log('Using Ethereal test account:', testAccount.user);
    } else if (!smtpOptions || !smtpOptions.auth || !smtpOptions.auth.user || !smtpOptions.auth.pass) {
        const testAccount = await nodemailer.createTestAccount();
        transporter = nodemailer.createTransport({
            host: 'smtp.ethereal.email',
            port: 587,
            auth: {
                user: testAccount.user,
                pass: testAccount.pass
            }
        });
        console.log('Using generated test account:', testAccount.user);
    } else {
        transporter = nodemailer.createTransport(smtpOptions);
    }

    info = await transporter.sendMail({ from, to, subject, html });
    const url = nodemailer.getTestMessageUrl(info);
    if (url) {
        console.log('Ethereal preview URL:', url);
    } else {
        console.log('Email sent, preview URL not available. messageId=', info.messageId);
    }

    return info;
}