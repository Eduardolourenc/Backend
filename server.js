const express = require('express');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Array para armazenar tarefas (simula banco de dados)
let tarefas = [];

// ==================== ROTAS ====================

// POST - Criar nova tarefa
app.post('/tarefas', (req, res) => {
    console.log('📥 Tarefa recebida:', req.body);
    
    const tarefa = {
        ...req.body,
        receivedAt: new Date().toISOString()
    };
    
    tarefas.push(tarefa);
    
    console.log('✅ Total de tarefas:', tarefas.length);
    
    res.status(201).json({
        message: 'Tarefa criada com sucesso!',
        tarefa: tarefa
    });
});

// GET - Listar todas as tarefas
app.get('/tarefas', (req, res) => {
    console.log('📋 Listando tarefas...');
    res.json({
        total: tarefas.length,
        tarefas: tarefas
    });
});

// GET - Buscar tarefa por ID
app.get('/tarefas/:id', (req, res) => {
    const { id } = req.params;
    const tarefa = tarefas.find(t => t.id === id);
    
    if (!tarefa) {
        return res.status(404).json({ message: 'Tarefa não encontrada' });
    }
    
    res.json(tarefa);
});

// PUT - Atualizar tarefa
app.put('/tarefas/:id', (req, res) => {
    const { id } = req.params;
    const index = tarefas.findIndex(t => t.id === id);
    
    if (index === -1) {
        return res.status(404).json({ message: 'Tarefa não encontrada' });
    }
    
    tarefas[index] = {
        ...tarefas[index],
        ...req.body,
        updatedAt: new Date().toISOString()
    };
    
    console.log('✏️ Tarefa atualizada:', tarefas[index]);
    
    res.json({
        message: 'Tarefa atualizada com sucesso!',
        tarefa: tarefas[index]
    });
});

// DELETE - Deletar tarefa
app.delete('/tarefas/:id', (req, res) => {
    const { id } = req.params;
    const index = tarefas.findIndex(t => t.id === id);
    
    if (index === -1) {
        return res.status(404).json({ message: 'Tarefa não encontrada' });
    }
    
    const tarefaDeletada = tarefas.splice(index, 1)[0];
    
    console.log('🗑️ Tarefa deletada:', tarefaDeletada);
    
    res.json({
        message: 'Tarefa deletada com sucesso!',
        tarefa: tarefaDeletada
    });
});

// ==================== SERVIDOR ====================

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor backend rodando em http://localhost:${PORT}`);
    console.log(`📡 Pronto para receber requisições!`);
    console.log(`\nRotas disponíveis:`);
    console.log(`  POST   http://localhost:${PORT}/tarefas       - Criar tarefa`);
    console.log(`  GET    http://localhost:${PORT}/tarefas       - Listar todas`);
    console.log(`  GET    http://localhost:${PORT}/tarefas/:id   - Buscar por ID`);
    console.log(`  PUT    http://localhost:${PORT}/tarefas/:id   - Atualizar`);
    console.log(`  DELETE http://localhost:${PORT}/tarefas/:id   - Deletar`);
});
