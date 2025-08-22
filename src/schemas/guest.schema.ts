/**
 * @openapi
 * tags:
 *   - name: Hóspedes
 *     description: Endpoints relacionados aos hóspedes

 * /guests:
 *   get:
 *     tags:
 *       - Hóspedes
 *     summary: Lista todos os hóspedes
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de hóspedes retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Guest'
 *       500:
 *         description: Erro ao buscar hóspedes

 *   post:
 *     tags:
 *       - Hóspedes
 *     summary: Cria um novo hóspede
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - cellphone
 *               - cpf
 *               - adminId
 *             properties:
 *               name:
 *                 type: string
 *               cellphone:
 *                 type: string
 *               cpf:
 *                 type: string
 *               adminId:
 *                 type: string
 *                 format: uuid
 *     responses:
 *       201:
 *         description: Hóspede criado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Guest'
 *       500:
 *         description: Erro ao criar hóspede

 * /guests/{id}:
 *   get:
 *     tags:
 *       - Hóspedes
 *     summary: Busca um hóspede pelo ID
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
 *         description: Hóspede encontrado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Guest'
 *       404:
 *         description: Hóspede não encontrado
 *       500:
 *         description: Erro ao buscar hóspede

 *   put:
 *     tags:
 *       - Hóspedes
 *     summary: Atualiza um hóspede pelo ID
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
 *               name:
 *                 type: string
 *               cellphone:
 *                 type: string
 *               cpf:
 *                 type: string
 *     responses:
 *       200:
 *         description: Hóspede atualizado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Guest'
 *       404:
 *         description: Hóspede não encontrado
 *       500:
 *         description: Erro ao atualizar hóspede

 *   delete:
 *     tags:
 *       - Hóspedes
 *     summary: Remove um hóspede pelo ID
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
 *         description: Hóspede deletado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Guest'
 *       404:
 *         description: Hóspede não encontrado
 *       500:
 *         description: Erro ao deletar hóspede

 * /guests/admin/{adminId}:
 *   get:
 *     tags:
 *       - Hóspedes
 *     summary: Lista hóspedes de um administrador específico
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
 *         description: Lista de hóspedes do administrador retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Guest'
 *       500:
 *         description: Erro ao buscar hóspedes do administrador

 * components:
 *   schemas:
 *     Guest:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *         name:
 *           type: string
 *         cellphone:
 *           type: string
 *         cpf:
 *           type: string
 *         adminId:
 *           type: string
 *           format: uuid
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
 *         reservations:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               id:
 *                 type: string
 *                 format: uuid
 *               origin:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [CONFIRMED, CANCELED]
 *               start:
 *                 type: string
 *                 format: date-time
 *               end:
 *                 type: string
 *                 format: date-time
 *               cancellReason:
 *                 type: string
 *                 nullable: true
 *               checkin:
 *                 type: string
 *                 format: date-time
 *                 nullable: true
 *               checkout:
 *                 type: string
 *                 format: date-time
 *                 nullable: true
 */