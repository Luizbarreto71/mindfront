// controllers/authController.js
const { MercadoPagoConfig, Preference } = require('mercadopago');

const client = new MercadoPagoConfig({ accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN });

exports.criarPagamento = async (req, res) => {
  const { userId, email } = req.body;

  try {
    const preference = await new Preference(client).create({
      items: [
        {
          title: 'Acesso Premium MindKids',
          quantity: 1,
          unit_price: 19.90,
          currency_id: 'BRL'
        }
      ],
      payer: {
        email: email
      },
      external_reference: userId.toString(),
      back_urls: {
        success: `${process.env.FRONTEND_URL}/pagamento/sucesso`,
        failure: `${process.env.FRONTEND_URL}/pagamento/erro`,
        pending: `${process.env.FRONTEND_URL}/pagamento/pendente`
      },
      auto_return: 'approved',
      notification_url: `${process.env.BACKEND_URL}/api/pagamentos/webhook`
    });

    res.status(200).json({ init_point: preference.init_point });
  } catch (error) {
    console.error("Erro ao criar pagamento:", error);
    res.status(500).json({ erro: "Erro ao criar pagamento" });
  }
};