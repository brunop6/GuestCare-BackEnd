/**
 * @openapi
 * tags:
 *   - name: Decorações
 *     description: Endpoints relacionados às decorações

 * /decorations:
 *   get:
 *     tags:
 *       - Decorações
 *     summary: Lista todas as decorações
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de decorações retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Decoration'
 *       500:
 *         description: Erro ao buscar decorações

 *   post:
 *     tags:
 *       - Decorações
 *     summary: Cria uma nova decoração
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - observation
 *               - type
 *               - adminId
 *             properties:
 *               observation:
 *                 type: string
 *               type:
 *                 type: string
 *               adminId:
 *                 type: string
 *                 format: uuid
 *               reservationId:
 *                 type: string
 *                 format: uuid
 *                 nullable: true
 *     responses:
 *       201:
 *         description: Decoração criada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Decoration'
 *       500:
 *         description: Erro ao criar decoração

 * /decorations/{id}:
 *   get:
 *     tags:
 *       - Decorações
 *     summary: Busca uma decoração pelo ID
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
 *         description: Decoração encontrada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Decoration'
 *       404:
 *         description: Decoração não encontrada
 *       500:
 *         description: Erro ao buscar decoração

 *   put:
 *     tags:
 *       - Decorações
 *     summary: Atualiza uma decoração pelo ID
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
 *               observation:
 *                 type: string
 *               type:
 *                 type: string
 *               reservationId:
 *                 type: string
 *                 format: uuid
 *                 nullable: true
 *     responses:
 *       200:
 *         description: Decoração atualizada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Decoration'
 *       404:
 *         description: Decoração não encontrada
 *       500:
 *         description: Erro ao atualizar decoração

 *   delete:
 *     tags:
 *       - Decorações
 *     summary: Remove uma decoração pelo ID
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
 *         description: Decoração deletada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Decoration'
 *       404:
 *         description: Decoração não encontrada
 *       500:
 *         description: Erro ao deletar decoração

 * /decorations/admin/{adminId}:
 *   get:
 *     tags:
 *       - Decorações
 *     summary: Lista decorações de um administrador específico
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
 *         description: Lista de decorações do administrador retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Decoration'
 *       500:
 *         description: Erro ao buscar decorações do administrador

 * components:
 *   schemas:
 *     Decoration:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *         observation:
 *           type: string
 *         type:
 *           type: string
 *         adminId:
 *           type: string
 *           format: uuid
 *         reservationId:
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
 *         items:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               id:
 *                 type: string
 *                 format: uuid
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *                 nullable: true
 *               quantity:
 *                 type: integer
 *         reservation:
 *           type: object
 *           nullable: true
 *           properties:
 *             id:
 *               type: string
 *               format: uuid
 *             origin:
 *               type: string
 *             status:
 *               type: string
 *               enum: [CONFIRMED, CANCELED]
 *             start:
 *               type: string
 *               format: date-time
 *             end:
 *               type: string
 *               format: date-time
 *             guests:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Guest'
 */