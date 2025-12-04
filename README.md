# 📞 API de Lista de Contatos

![Status](https://img.shields.io/badge/status-online-brightgreen)
![Node](https://img.shields.io/badge/Node.js-18+-blue)
![Express](https://img.shields.io/badge/Express.js-Framework-black)
![Postman](https://img.shields.io/badge/Tested%20with-Postman-orange)

Uma API simples para criar, listar e excluir contatos.  
Projeto desenvolvido para fins de estudo, com testes realizados pelo **Postman**.


# 🚀 Funcionalidades

- ➕ Criar um novo contato  
- 📄 Listar todos os contatos  
- ❌ Excluir um contato existente  

---

# 📌 Endpoints

## **1️⃣ Criar um Contato**
**POST** `/contato`

### **Body (JSON)**
```json
{
    "name": "João"
}
```
### **2️⃣ Listar Contatos**
**GET** `/contatos`

### **Resposta**
```json
[
    { "name": "João" },
    { "name": "Maria" }
]
```
### **3️⃣ Excluir um Contato**

**DELETE** `/contato?name=João`

### **Resposta**
```json
{
    "message": "Contato removido com sucesso!"
}
```
# 📦 Como Executar o Projeto

**Instale as dependências:**
```bash
npm install
```
**Inicie o servidor:**
```bash
npm run dev
```
**API estará disponível em:**
```bash
http://localhost:3000
```