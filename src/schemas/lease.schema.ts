/**
 * @openapi
 * tags:
 *   - name: Locações
 *     description: Endpoints relacionados às locações

 * /leases:
 *   get:
 *     tags:
 *       - Locações
 *     summary: Lista todas as locações
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de locações retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Lease'
 *       500:
 *         description: Erro ao buscar locações

 *   post:
 *     tags:
 *       - Locações
 *     summary: Cria uma nova locação
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - acceptAnimals
 *               - address
 *               - capacity
 *               - name
 *               - status
 *               - adminId
 *             properties:
 *               acceptAnimals:
 *                 type: boolean
 *               address:
 *                 type: string
 *               capacity:
 *                 type: integer
 *                 minimum: 1
 *               name:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [ACTIVE, INACTIVE]
 *               adminId:
 *                 type: string
 *                 format: uuid
 *               photoId:
 *                 type: string
 *                 format: uuid
 *                 nullable: true
 *     responses:
 *       201:
 *         description: Locação criada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Lease'
 *       500:
 *         description: Erro ao criar locação

 * /leases/{id}:
 *   get:
 *     tags:
 *       - Locações
 *     summary: Busca uma locação pelo ID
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
 *         description: Locação encontrada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Lease'
 *       404:
 *         description: Locação não encontrada
 *       500:
 *         description: Erro ao buscar locação

 *   put:
 *     tags:
 *       - Locações
 *     summary: Atualiza uma locação pelo ID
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
 *               acceptAnimals:
 *                 type: boolean
 *               address:
 *                 type: string
 *               capacity:
 *                 type: integer
 *                 minimum: 1
 *               name:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [ACTIVE, INACTIVE]
 *               photoId:
 *                 type: string
 *                 format: uuid
 *                 nullable: true
 *     responses:
 *       200:
 *         description: Locação atualizada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Lease'
 *       404:
 *         description: Locação não encontrada
 *       500:
 *         description: Erro ao atualizar locação

 *   delete:
 *     tags:
 *       - Locações
 *     summary: Remove uma locação pelo ID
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
 *         description: Locação deletada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Lease'
 *       404:
 *         description: Locação não encontrada
 *       500:
 *         description: Erro ao deletar locação

 * /leases/admin/{adminId}:
 *   get:
 *     tags:
 *       - Locações
 *     summary: Lista locações de um administrador específico
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: adminId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de locações do administrador retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Lease'
 *       500:
 *         description: Erro ao buscar locações do administrador

 * components:
 *   schemas:
 *     Lease:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *         acceptAnimals:
 *           type: boolean
 *         address:
 *           type: string
 *         capacity:
 *           type: integer
 *         name:
 *           type: string
 *         status:
 *           type: string
 *           enum: [ACTIVE, INACTIVE]
 *         adminId:
 *           type: string
 *           format: uuid
 *         photoId:
 *           type: string
 *           format: uuid
 *           nullable: true
 *         admin:
 *           type: object
 *           properties:
 *             id:
 *               type: string
 *               format: uuid
 *             name:
 *               type: string
 *             email:
 *               type: string
 *         photo:
 *           type: object
 *           nullable: true
 *           properties:
 *             id:
 *               type: string
 *               format: uuid
 *             photo:
 *               type: string
 *         services:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Service'
 */