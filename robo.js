// =====================================
// IMPORTAÇÕES
// =====================================
const qrcode = require("qrcode-terminal");
const { Client, LocalAuth, MessageMedia } = require("whatsapp-web.js");

// =====================================
// CONFIGURAÇÃO DO CLIENTE
// =====================================
const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: {
    headless: true,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--disable-gpu",
      "--single-process",
    ],
  },
});

// =====================================
const stages = {};
const delay = (ms) => new Promise((res) => setTimeout(res, ms));

// =====================================
// QR CODE
// =====================================
client.on("qr", (qr) => {
  console.log("📲 Escaneie o QR Code abaixo:");
  qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
  console.log("✅ WhatsApp conectado.");
});

client.initialize();

// =====================================
// FUNÇÃO – EXPLICAÇÃO DO FURINHO
// =====================================
async function enviarExplicacaoFurinho(client, msg, chat) {
  const typing = async () => {
    await chat.sendStateTyping();
    await delay(1200);
  };

  await typing();
  await client.sendMessage(
    msg.from,
    "O OBJETIVO do furinho com o método humanizado, é que seja realizado no conforto do seu lar 🏡\n\n" +
    "E que seja um procedimento tranquilo, confortável, gerando uma boa lembrança para a família, acolhimento para o bebê 🥹🌸"
  );

  await delay(1500);

  await client.sendMessage(
    msg.from,
    "*Como funciona o furinho humanizado?* 🌈✨\n\n" +
    "O procedimento é realizado no conforto do seu lar 🏠\n\n" +
    "Utilizamos um anestésico local na orelhinha da bebê que fica por 35 minutos;\n\n" +
    "Localizamos o ponto da perfuração precisamente medido e com calma com o auxílio de um paquímetro\n\n" +
    "❌ *NÃO UTILIZAMOS PISTOLAS*\n\n" +
    "Tudo no tempo do bebê;\n" +
    "Não faz contenção;\n" +
    "Uso de matérias estéreis e descartáveis;\n\n" +
    "Uso de laserterapia para auxílio na cicatrização ✨\n\n" +
    "E assim é feito como for melhor para sua princesa 👑\n" +
    "-sem interferir na rotina, pode ser dormindo, brincando, mamando, como for melhor para mamãe e bebê 🥹❤️"
  );

  const pdf = MessageMedia.fromFilePath("./Furinho.pdf");
  await client.sendMessage(msg.from, pdf);

  stages[msg.from] = "furinho_duvida";

  await client.sendMessage(
    msg.from,
    "Alguma dúvida sobre o procedimento? ✨\n\n1️⃣ Sim\n2️⃣ Não"
  );
}

// =====================================
// FUNIL
// =====================================
client.on("message", async (msg) => {
  try {
    if (!msg.from || msg.from.endsWith("@g.us")) return;

    const chat = await msg.getChat();
    if (chat.isGroup) return;

    const texto = msg.body.trim();
    const textoLower = texto.toLowerCase();

    const typing = async () => {
      await chat.sendStateTyping();
      await delay(1200);
    };
// =====================================
// MENU INICIAL
// =====================================    
    if (/^(menu|oi|olá|ola|bom dia|boa tarde|boa noite)$/i.test(textoLower)) {
      stages[msg.from] = "menu";
      await typing();
      await client.sendMessage(
        msg.from,
        "Olá! 💕 Seja bem-vinda à *Natus – Assistência Materno Infantil*.\n\n" +
        "Como podemos te ajudar hoje?\n\n" +
        "1️⃣ Assistência completa – Gestação + Parto\n" +
        "2️⃣ Consultoria de amamentação\n" +
        "3️⃣ Furinho humanizado\n" +
        "4️⃣ Laserterapia\n" +
        "5️⃣ Medicação EV em domicílio\n" +
        "6️⃣ Já sou Cliente Natus"
      );
      return;
    }

    if (!stages[msg.from]) stages[msg.from] = "menu";
// =====================================
// MENU
// =====================================
    if (stages[msg.from] === "menu") {
      if (["1", "2", "4", "5", "6"].includes(texto)) {
        await typing();
        await client.sendMessage(
          msg.from,
          "Perfeito 🤍 Nossa equipe entrará em contato com você em breve."
        );
        delete stages[msg.from];
        return;
      }

      if (texto === "3") {
        stages[msg.from] = "furinho_nasceu";
        await typing();
        await client.sendMessage(
          msg.from,
          "A bebê já nasceu? 💕\n\n1️⃣ Sim\n2️⃣ Não"
        );
        return;
      }
    }
// =====================================
// NASCEU
// =====================================
    if (stages[msg.from] === "furinho_nasceu") {
      if (texto === "2") {
        await typing();
        await client.sendMessage(
          msg.from,
          "Parabéns pela gestação 🤍 A Enf. *Maressa* continuará seu atendimento."
        );
        delete stages[msg.from];
        return;
      }

      if (texto === "1") {
        stages[msg.from] = "furinho_idade";
        await typing();
        await client.sendMessage(
          msg.from,
          "Qual a idade?\n\n" +
          "1️⃣ RN (até 28 dias)\n" +
          "2️⃣ 1 a 3 meses\n" +
          "3️⃣ 4 meses a 1 ano\n" +
          "4️⃣ Criança\n" +
          "5️⃣ Adulto"
        );
        return;
      }
    }
// =====================================
// IDADE
// =====================================
    if (stages[msg.from] === "furinho_idade") {
      if (["3", "4", "5"].includes(texto)) {
        await typing();
        await client.sendMessage(
          msg.from,
          "Obrigada 🤍 A Enf. *Maressa* entrará em contato com você."
        );
        delete stages[msg.from];
        return;
      }

      if (["1", "2"].includes(texto)) {
        stages[msg.from] = "furinho_joia";
        await typing();
        await client.sendMessage(
          msg.from,
          "Perfeito! 😉\n\n" +
          "Recomendamos realizar o primeiro furinho, a partir de 7 dias de vida da bebê,\n" +
          "e ter mais de 2,5 kg✨\n\n" +
          "Após, não tem restrição!\n" +
          "Porém, quanto mais cedo, mais tranquilo o procedimento para o bebê 🥹🥰\n\n" +
          "Você já tem a joia?\n\n1️⃣ Já tenho\n2️⃣ Ver catálogo"
        );
        return;
      }
    }
// =====================================
// JOIA
// =====================================
if (stages[msg.from] === "furinho_joia") {

  if (texto === "1") {
    await typing();
    await client.sendMessage(
      msg.from,
      "Só efetuamos o furinho com jóias em aço cirúrgico ou ouro.\n\n" +
      "❌ NÃO FAZEMOS FURINHO COM PRATA OU COM PEÇAS BANHADAS. \n\n" +
      "👉 https://wa.me/c/554174018680"
    );

    await enviarExplicacaoFurinho(client, msg, chat);
    return;
  }

  if (texto === "2") {
    await typing();
    await client.sendMessage(
      msg.from,
      "Vou te enviar o catálogo 💎✨"
    );

    await client.sendMessage(
      msg.from,
      "👉 https://wa.me/c/554174018680"
    );

    stages[msg.from] = "furinho_pos_catalogo";

    await typing();
    await client.sendMessage(
      msg.from,
      "Após escolher a joia, deseja que eu explique como funciona o procedimento? ✨\n\n" +
      "1️⃣ Sim\n2️⃣ Não"
    );

    return;
  }
}

// =====================================
// FURINHO – APÓS CATÁLOGO
// =====================================
if (stages[msg.from] === "furinho_pos_catalogo") {

  if (texto === "1") {
    await enviarExplicacaoFurinho(client, msg, chat);
    return;
  }

  if (texto === "2") {
    await typing();
    await client.sendMessage(
      msg.from,
      "Tudo bem 🤍 A Enf. *Maressa* vai continuar seu atendimento."
    );
    delete stages[msg.from];
    return;
  }
}
// =====================================
// DÚVIDA
// =====================================
if (stages[msg.from] === "furinho_duvida") {
  if (texto === "1") {
    await typing();
    await client.sendMessage(
      msg.from,
      "A *Maressa* vai tirar suas dúvidas 🤍"
    );
    delete stages[msg.from];
    return;
  }

  if (texto === "2") {
    stages[msg.from] = "furinho_valores";
    await typing();
    await client.sendMessage(
      msg.from,
      "Posso te mandar os valores? 💓\n\n1️⃣ Sim\n2️⃣ Não"
    );
    return;
  }
}
// =====================================
// VALORES
// =====================================
    if (stages[msg.from] === "furinho_valores") {
      if (texto === "1") {
        await typing();
        await client.sendMessage(
          msg.from,
          "*Valores*\n\n" +
          "Procedimento completo + laserterapia\n\n" +
          "💎 Com brinco: R$240,00\n" +
          "✨ Sem brinco: R$220,00\n\n" +
          "Incluso certificado de princesa, kit cuidados e brinde! 🌸✨\n\n" +
          "Região metropolitana cobramos uma taxa de deslocamento à depender dos KM\n\n" +
          "Taxa - favor mandar endereço para cálculo ✨"
        );

        await typing();

        await client.sendMessage(
          msg.from,
          "Vamos agendar o furinho da sua princesa? 👑\n\n" +
          "Atendemos de segunda a sexta das 08:00 às 17:00 horas\n" +
          "Sábados das 08:00 às 11:00 horas\n\n" +
          "1️⃣ Gostaria de agendar! 🗓️\n" +
          "2️⃣ Gostaria de falar com alguém 🤗"
        );

        stages[msg.from] = "furinho_final";
        return;
      }

      if (texto === "2") {
        await typing();
        await client.sendMessage(
          msg.from,
          "A Enf. *Maressa* entrará em contato com você 🤍"
        );
        delete stages[msg.from];
        return;
      }
    }
// =====================================
// FINAL
// =====================================
    if (stages[msg.from] === "furinho_final") {
      if (texto === "1" || texto === "2") {
        await typing();
        await client.sendMessage(
          msg.from,
          "Perfeito 🤍 Nossa equipe entrará em contato com você em breve."
        );
        delete stages[msg.from];
        return;
      }
    }

  } catch (err) {
    console.error("❌ Erro:", err);
  }
});
