const express = require('express');
const app = express();

// Render'ın botu uyutmaması için web arayüzü
app.get('/', (req, res) => {
  res.send('Bot 7/24 Aktif Durumda!');
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Web sunucusu ${port} portunda hazır.`);
});

const { 
    Client, GatewayIntentBits, ActionRowBuilder, ButtonBuilder, 
    ButtonStyle, EmbedBuilder, PermissionsBitField, ChannelType,
    ModalBuilder, TextInputBuilder, TextInputStyle, InteractionType 
} = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds, 
        GatewayIntentBits.GuildMessages, 
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ]
});

// Render Environment Variables kısmından TOKEN'ı çeker
const TOKEN = process.env.TOKEN; 

client.once('ready', () => {
    console.log(`${client.user.tag} aktif! Bot komutları bekliyor...`);
});

// --- KURULUM KOMUTLARI ---
client.on('messageCreate', async (message) => {
    if (message.author.bot) return;
    if (!message.member.permissions.has(PermissionsBitField.Flags.Administrator)) return;

    // !ticket-kur komutu
    if (message.content === '!ticket-kur') {
        const embed = new EmbedBuilder()
            .setTitle('🎫 Destek Talebi')
            .setDescription('Yardım almak için aşağıdaki butona tıklayarak bir kanal açabilirsiniz.')
            .setColor(0x00FF00);

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId('ticket_ac')
                .setLabel('Ticket Aç')
                .setEmoji('📩')
                .setStyle(ButtonStyle.Primary)
        );

        await message.channel.send({ embeds: [embed], components: [row] });
    }

    // !basvuru-kur komutu
    if (message.content