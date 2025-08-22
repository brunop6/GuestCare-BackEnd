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
 *               - requesterId
 *               - leaseId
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
 *               requesterId:
 *                 type: string
 *                 format: uuid
 *               leaseId:
 *                 type: string
 *                 format: uuid
 *     responses:
 *       201:
 *         description: Serviço criado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Service'
 *       500:
 *         description: Erro ao criar serviço

 * /services/{id}:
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
 *       404:
 *         description: Serviço não encontrado
 *       500:
 *         description: Erro ao deletar serviço
 * 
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
 *             required:
 *               - observations
 *               - priority
 *               - status
 *               - timeEstimate
 *               - type
 *               - requesterId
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
 *               requesterId:
 *                 type: string
 *                 format: uuid
 *     responses:
 *       200:
 *         description: Serviço atualizado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Service'
 *       404:
 *         description: Serviço não encontrado
 *       500:
 *         description: Erro ao atualizar serviço
 
 * /services/requested/{requesterId}:
 *   get:
 *     tags:
 *       - Serviços
 *     summary: Lista serviços solicitados por um usuário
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
 *       500:
 *         description: Erro ao buscar serviços solicitados
 * 
 * components:
 *  schemas:
 *    Service:
 *     type: object
 *     properties:
 *       id:
 *         type: string
 *         format: uuid
 *       observations:
 *         type: string
 *       priority:
 *         type: string
 *         enum: [LOW, MEDIUM, HIGH]
 *       status:
 *         type: string
 *         enum: [PENDING, IN_PROGRESS, COMPLETED]
 *       timeEstimate:
 *         type: number
 *         format: float
 *       type:
 *         type: string
 *         enum: [CLEANING, DECORATION, MAINTENANCE]
 *       start:
 *         type: string
 *         format: date-time
 *         nullable: true
 *       end:
 *         type: string
 *         format: date-time
 *         nullable: true
 *       requesterId:
 *         type: string
 *         format: uuid
 *       leaseId:
 *         type: string
 *         format: uuid
 *         nullable: true
 */