/**
 * @openapi
 * tags:
 *   - name: Serviços
 *     description: Endpoints relacionados aos serviços

 * /services:
 *   get:
 *     tags:
 *       - Serviços
 *     summary: Lista todos os serviços
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de serviços retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Service'
 *       401:
 *         description: Usuário não autenticado
 *       403:
 *         description: Acesso negado
 *       500:
 *         description: Erro ao buscar serviços

 *   post:
 *     tags:
 *       - Serviços
 *     summary: Cria um novo serviço
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - observations
 *               - priority
 *               - status
 *               - timeEstimate
 *               - type
 *             properties:
 *               observations:
 *                 type: string
 *               priority:
 *                 type: string
 *                 enum: [LOW, MEDIUM, HIGH]
 *               status:
 *                 type: string
 *                 enum: [PENDING, IN_PROGRESS, COMPLETED]
 *               timeEstimate:
 *                 type: number
 *                 format: float
 *               type:
 *                 type: string
 *                 enum: [CLEANING, DECORATION, MAINTENANCE]
 *               start:
 *                 type: string
 *                 format: date-time
 *                 nullable: true
 *               end:
 *                 type: string
 *                 format: date-time
 *                 nullable: true
 *               leaseId:
 *                 type: string
 *                 format: uuid
 *                 nullable: true
 *     responses:
 *       201:
 *         description: Serviço criado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Service'
 *       401:
 *         description: Usuário não autenticado
 *       403:
 *         description: Acesso negado
 *       500:
 *         description: Erro ao criar serviço

 * /services/{id}:
 *   get:
 *     tags:
 *       - Serviços
 *     summary: Busca um serviço pelo ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Serviço encontrado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Service'
 *       401:
 *         description: Usuário não autenticado
 *       403:
 *         description: Acesso negado
 *       404:
 *         description: Serviço não encontrado
 *       500:
 *         description: Erro ao buscar serviço

 *   put:
 *     tags:
 *       - Serviços
 *     summary: Atualiza um serviço pelo ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               observations:
 *                 type: string
 *               priority:
 *                 type: string
 *                 enum: [LOW, MEDIUM, HIGH]
 *               status:
 *                 type: string
 *                 enum: [PENDING, IN_PROGRESS, COMPLETED]
 *               timeEstimate:
 *                 type: number
 *                 format: float
 *               type:
 *                 type: string
 *                 enum: [CLEANING, DECORATION, MAINTENANCE]
 *               start:
 *                 type: string
 *                 format: date-time
 *                 nullable: true
 *               end:
 *                 type: string
 *                 format: date-time
 *                 nullable: true
 *     responses:
 *       200:
 *         description: Serviço atualizado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Service'
 *       401:
 *         description: Usuário não autenticado
 *       403:
 *         description: Acesso negado
 *       404:
 *         description: Serviço não encontrado
 *       500:
 *         description: Erro ao atualizar serviço

 *   delete:
 *     tags:
 *       - Serviços
 *     summary: Remove um serviço pelo ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Serviço deletado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Service'
 *       401:
 *         description: Usuário não autenticado
 *       403:
 *         description: Acesso negado
 *       404:
 *         description: Serviço não encontrado
 *       500:
 *         description: Erro ao deletar serviço

 * /services/requested/{requesterId}:
 *   get:
 *     tags:
 *       - Serviços
 *     summary: Lista serviços solicitados por um usuário específico
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: requesterId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de serviços solicitados retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Service'
 *       401:
 *         description: Usuário não autenticado
 *       403:
 *         description: Acesso negado
 *       500:
 *         description: Erro ao buscar serviços solicitados

 * /services/worker/{workerId}:
 *   get:
 *     tags:
 *       - Serviços
 *     summary: Lista serviços atribuídos a um trabalhador específico
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: workerId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de serviços do trabalhador retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Service'
 *       401:
 *         description: Usuário não autenticado
 *       403:
 *         description: Acesso negado
 *       500:
 *         description: Erro ao buscar serviços do trabalhador

 * /services/lease/{leaseId}:
 *   get:
 *     tags:
 *       - Serviços
 *     summary: Lista serviços de uma locação específica
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: leaseId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de serviços da locação retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Service'
 *       401:
 *         description: Usuário não autenticado
 *       403:
 *         description: Acesso negado
 *       500:
 *         description: Erro ao buscar serviços da locação

 * /services/{serviceId}/workers/{workerId}:
 *   post:
 *     tags:
 *       - Serviços
 *     summary: Adiciona um trabalhador ao serviço
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: serviceId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *       - name: workerId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Trabalhador adicionado ao serviço com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Service'
 *       401:
 *         description: Usuário não autenticado
 *       403:
 *         description: Acesso negado
 *       404:
 *         description: Serviço ou trabalhador não encontrado
 *       409:
 *         description: Trabalhador já está atribuído a este serviço
 *       500:
 *         description: Erro ao adicionar trabalhador ao serviço

 *   delete:
 *     tags:
 *       - Serviços
 *     summary: Remove um trabalhador do serviço
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: serviceId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *       - name: workerId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Trabalhador removido do serviço com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Service'
 *       401:
 *         description: Usuário não autenticado
 *       403:
 *         description: Acesso negado
 *       404:
 *         description: Trabalhador não está atribuído a este serviço
 *       500:
 *         description: Erro ao remover trabalhador do serviço

 * components:
 *   schemas:
 *     Service:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *         observations:
 *           type: string
 *         priority:
 *           type: string
 *           enum: [LOW, MEDIUM, HIGH]
 *         status:
 *           type: string
 *           enum: [PENDING, IN_PROGRESS, COMPLETED]
 *         timeEstimate:
 *           type: number
 *           format: float
 *         type:
 *           type: string
 *           enum: [CLEANING, DECORATION, MAINTENANCE]
 *         start:
 *           type: string
 *           format: date-time
 *           nullable: true
 *         end:
 *           type: string
 *           format: date-time
 *           nullable: true
 *         requesterId:
 *           type: string
 *           format: uuid
 *         leaseId:
 *           type: string
 *           format: uuid
 *           nullable: true
 *         requester:
 *           type: object
 *           properties:
 *             id:
 *               type: string
 *               format: uuid
 *             name:
 *               type: string
 *             email:
 *               type: string
 *         workers:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               id:
 *                 type: string
 *                 format: uuid
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               userType:
 *                 type: string
 *                 enum: [CLEANING, MAINTENANCE]
 *         lease:
 *           type: object
 *           nullable: true
 *           properties:
 *             id:
 *               type: string
 *               format: uuid
 *             name:
 *               type: string
 *             address:
 *               type: string
 */