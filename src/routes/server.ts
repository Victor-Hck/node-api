import express from 'express';
import { createContact, deleteContact, getContacts } from '../services/contatos.js';

const router = express.Router();

const dataSource = './data/list.txt';

router.post('/contato', async (req, res) => {
    const { name } = req.body;

    if(!name || name.length < 2) {
        // Se não utilizar o return a função continua sendo executada
        return res.json({ error: 'Nome precisa ter pelo menos 2 caracteres.' });
    }

    // Processamento dos dados
    await createContact(name);

    res.status(201).json({ contato: name });
});

router.get('/contatos', async (req, res) => {
    let list = await getContacts();

    res.json({ contatos: list });
});

router.delete('/contato', async (req, res) => {
    const { name } = req.query;

    if(!name) {
        return res.json({ error: 'Precisa mandar um nome para excluir.'})
    }

    await deleteContact(name as string);

    res.json({ contato: name });
        // return (item !== name);
        // if(item !== name) {
        //     return true;
        // } else {
        //     return false;
        // }
    // });
});

export default router;