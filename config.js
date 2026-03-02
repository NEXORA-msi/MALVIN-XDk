/**
 * Global Configuration for WhatsApp MD Bot
 */

module.exports = {
    // Bot Owner Configuration
    ownerNumber: ['2347025653986','917023951514'], // Add your number without + or spaces (e.g., 919876543210)
    ownerName: ['Knight Bot Mini', 'Professor'], // Owner names corresponding to ownerNumber array
    
    // Bot Configuration
    botName: 'Knight Bot Mini',
    prefix: '.',
    sessionName: 'session',
    sessionID: process.env.SESSION_ID || 'KnightBot!H4sIAAAAAAAAA5VU27KiOBT9l7xiNSAKStWpauSieEFRvE71Q4SAEQyYBAW7/PcpzqVPP8z0nHkLO2Httfdae/8EJMcMTVAN9J+goPgGOWqOvC4Q0MGgjGNEQQtEkEOgg71lDJa5+CCDowiHnVOK83AzvxpQdKN4JR5JaS6Doyqdh8kLeLZAUR4zHP4BcLy9XtcPfJ15uy5az60eiTe7erQQT+HgaBIbBfPb6nZS0ix9Ac8GEWKKSWIXJ3RBFGYTVC8gpl+jX4+zrX/cEnOJq/VdnAbu/jEhhp8dKmrVAQmy5EoDvN7Z7tfoC0OLbW5n45IZt1i5Qro1zx1RVlbmBWL5vBhfrLOQGlpmvNNnOCEociNEOOb1l/suGEvN6vlOhgXjwobJtsTLorwc/WHH2cmT7OrN5dQVCmP3ReKKbFlDykU/2kiGtzOL+7DbORERoXgdTq1obYp7x7lXM4n9TnxBP7yS/p++3wedS8SMPfTj4EFT6oQdosklamvR5iHZqh3Owmgx7hu7/dfo2+taIBK3UjncjIS0MjeOuzjTtrLwuSfKh8x1TKrloz7JP+lDXtI/sZTj6WMwUZREsNJrb+5Jgl2lVHDsgTBeo+QwRNVsrK4W6pILh2VYcKUtLTpZjxNLrkbWwavdorga3dvCnQnX+yxR5xgbL68Vpah2I6DLzxagKMGMU8hxTpqYprUAjG4rFFLEX7sLoLJqH8N+Z3mfKR0jWFrrkXFkKjnZj5WUhQ+Rn+/Dwq/ad/YCWqCgeYgYQ9EIM57TeoYYgwliQP/rRwsQVPE33ZpsitwCMaaMr0lZZDmMPkT9uIRhmJeEr2oSms0BUaBLn2HEOSYJa9pYEkjDE74h8wQ5A3oMM4Z+FYgoioDOaYl+Da2ZR03fnYNvWjPZAi1wedUDR0AHbaWjSe2u2lX6PVXvfWff7g0sLIpvBHHQAgQ2r4GHqpxC0ALZ2289WevLPand7SmK3vveRJ+/6DboEeIQZwzowJxOR5VrOPZ8Os5m0nBo2IlhJgb4LO/DJm86DPeafHqUmTlyPSebjCurMm9m2GEL3yu04vBY3Ccm4R5c+S//AAJ0IMalsjGVuQq929Xjk5UVCF67fU3vd3MvOutoHM38WZKscNkT+LFTbAerx6RyVF87SW1hZ4fHcisWgpJWCbMdbO6payQvTbYI3XCIfk823m7U7O7luWNr6rXmt+n8uA3UnsnI7Z4EQzKAmu9X5BFUbSeKJ6LDZUqL8uJ17GxJPDYYdVFKrC2qt/K+XwdnJnwY+HWAsvfFhV+91QjXfMYYve6Bd4H+U8g34o3fpGfrN4z3zfIv0zlYXub9fagV/qm2locVDv2eT+9kPrUkCyJ1Gz56ZlJowTZNwfP5owWKDPI4pxegA3Y5Npahedm41yVx/odMpiG5ppGsmrIzyLjxOREBviDG4aUAuqxp7Y4idVX17dWC5sUIslOzXJPFepyC598TzKJOXgcAAA==',
    newsletterJid: '120363161513685998@newsletter', // Newsletter JID for menu forwarding
    updateZipUrl: 'https://github.com/mruniquehacker/KnightBot-Mini/archive/refs/heads/main.zip', // URL to latest code zip for .update command
    
    // Sticker Configuration
    packname: 'Knight Bot Mini',
    
    // Bot Behavior
    selfMode: false, // Private mode - only owner can use commands
    autoRead: false,
    autoTyping: false,
    autoBio: false,
    autoSticker: false,
    autoReact: false,
    autoReactMode: 'bot', // set bot or all via cmd
    autoDownload: false,
    
    // Group Settings Defaults
    defaultGroupSettings: {
      antilink: false,
      antilinkAction: 'delete', // 'delete', 'kick', 'warn'
      antitag: false,
      antitagAction: 'delete',
      antiall: false, // Owner only - blocks all messages from non-admins
      antiviewonce: false,
      antibot: false,
      anticall: false, // Anti-call feature
      antigroupmention: false, // Anti-group mention feature
      antigroupmentionAction: 'delete', // 'delete', 'kick'
      welcome: false,
      welcomeMessage: '╭╼━≪•𝙽𝙴𝚆 𝙼𝙴𝙼𝙱𝙴𝚁•≫━╾╮\n┃𝚆𝙴𝙻𝙲𝙾𝙼𝙴: @user 👋\n┃Member count: #memberCount\n┃𝚃𝙸𝙼𝙴: time⏰\n╰━━━━━━━━━━━━━━━╯\n\n*@user* Welcome to *@group*! 🎉\n*Group 𝙳𝙴𝚂𝙲𝚁𝙸𝙿𝚃𝙸𝙾𝙽*\ngroupDesc\n\n> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ botName*',
      goodbye: false,
      goodbyeMessage: 'Goodbye @user 👋 We will never miss you!',
      antiSpam: false,
      antidelete: false,
      nsfw: false,
      detect: false,
      chatbot: false,
      autosticker: false // Auto-convert images/videos to stickers
    },
    
    // API Keys (add your own)
    apiKeys: {
      // Add API keys here if needed
      openai: '',
      deepai: '',
      remove_bg: ''
    },
    
    // Message Configuration
    messages: {
      wait: '⏳ Please wait...',
      success: '✅ Success!',
      error: '❌ Error occurred!',
      ownerOnly: '👑 This command is only for bot owner!',
      adminOnly: '🛡️ This command is only for group admins!',
      groupOnly: '👥 This command can only be used in groups!',
      privateOnly: '💬 This command can only be used in private chat!',
      botAdminNeeded: '🤖 Bot needs to be admin to execute this command!',
      invalidCommand: '❓ Invalid command! Type .menu for help'
    },
    
    // Timezone
    timezone: 'Asia/Kolkata',
    
    // Limits
    maxWarnings: 3,
    
    // Social Links (optional)
    social: {
      github: 'https://github.com/mruniquehacker',
      instagram: 'https://instagram.com/yourusername',
      youtube: 'http://youtube.com/@mr_unique_hacker'
    }
};
  
