/**
 * @openapi
 * tags:
 *   - name: Itens
 *     description: Endpoints relacionados aos itens de decoração

 * /items:
 *   get:
 *     tags:
 *       - Itens
 *     summary: Lista todos os itens
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de itens retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Item'
 *       500:
 *         description: Erro ao buscar itens

 *   post:
 *     tags:
 *       - Itens
 *     summary: Cria um novo item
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
 *               - quantity
 *               - adminId
 *               - decorationId
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *                 nullable: true
 *               quantity:
 *                 type: integer
 *                 minimum: 1
 *               adminId:
 *                 type: string
 *                 format: uuid
 *               decorationId:
 *                 type: string
 *                 format: uuid
 *     responses:
 *       201:
 *         description: Item criado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Item'
 *       500:
 *         description: Erro ao criar item

 * /items/{id}:
 *   get:
 *     tags:
 *       - Itens
 *     summary: Busca um item pelo ID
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
 *         description: Item encontrado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Item'
 *       404:
 *         description: Item não encontrado
 *       500:
 *         description: Erro ao buscar item

 *   put:
 *     tags:
 *       - Itens
 *     summary: Atualiza um item pelo ID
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
 *               description:
 *                 type: string
 *                 nullable: true
 *               quantity:
 *                 type: integer
 *                 minimum: 1
 *     responses:
 *       200:
 *         description: Item atualizado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Item'
 *       404:
 *         description: Item não encontrado
 *       500:
 *         description: Erro ao atualizar item

 *   delete:
 *     tags:
 *       - Itens
 *     summary: Remove um item pelo ID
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
 *         description: Item deletado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Item'
 *       404:
 *         description: Item não encontrado
 *       500:
 *         description: Erro ao deletar item

 * /items/admin/{adminId}:
 *   get:
 *     tags:
 *       - Itens
 *     summary: Lista itens de um administrador específico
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
 *         description: Lista de itens do administrador retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Item'
 *       500:
 *         description: Erro ao buscar itens do administrador

 * /items/decoration/{decorationId}:
 *   get:
 *     tags:
 *       - Itens
 *     summary: Lista itens de uma decoração específica
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: decorationId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de itens da decoração retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Item'
 *       500:
 *         description: Erro ao buscar itens da decoração

 * components:
 *   schemas:
 *     Item:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *         name:
 *           type: string
 *         description:
 *           type: string
 *           nullable: true
 *         quantity:
 *           type: integer
 *         adminId:
 *           type: string
 *           format: uuid
 *         decorationId:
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
 *         decoration:
 *           type: object
 *           properties:
 *             id:
 *               type: string
 *               format: uuid
 *             observation:
 *               type: string
 *             type:
 *               type: string
 *             reservation:
 *               type: object
 *               nullable: true
 *               properties:
 *                 id:
 *                   type: string
 *                   format: uuid
 *                 origin:
 *                   type: string
 *                 status:
 *                   type: string
 *                   enum: [CONFIRMED, CANCELED]
 *                 start:
 *                   type: string
 *                   format: date-time
 *                 end:
 *                   type: string
 *                   format: date-time
 *                 guests:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Guest'
 */