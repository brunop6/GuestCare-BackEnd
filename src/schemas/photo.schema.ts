/**
 * @openapi
 * tags:
 *   - name: Fotos
 *     description: Endpoints relacionados às fotos

 * /photos:
 *   get:
 *     tags:
 *       - Fotos
 *     summary: Lista todas as fotos
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de fotos retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Photo'
 *       500:
 *         description: Erro ao buscar fotos

 *   post:
 *     tags:
 *       - Fotos
 *     summary: Cria uma nova foto
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - photo
 *             properties:
 *               photo:
 *                 type: string
 *                 description: URL ou base64 da foto
 *     responses:
 *       201:
 *         description: Foto criada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Photo'
 *       500:
 *         description: Erro ao criar foto

 * /photos/{id}:
 *   get:
 *     tags:
 *       - Fotos
 *     summary: Busca uma foto pelo ID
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
 *         description: Foto encontrada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Photo'
 *       404:
 *         description: Foto não encontrada
 *       500:
 *         description: Erro ao buscar foto

 *   put:
 *     tags:
 *       - Fotos
 *     summary: Atualiza uma foto pelo ID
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
 *               photo:
 *                 type: string
 *                 description: URL ou base64 da foto
 *     responses:
 *       200:
 *         description: Foto atualizada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Photo'
 *       404:
 *         description: Foto não encontrada
 *       500:
 *         description: Erro ao atualizar foto

 *   delete:
 *     tags:
 *       - Fotos
 *     summary: Remove uma foto pelo ID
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
 *         description: Foto deletada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Photo'
 *       404:
 *         description: Foto não encontrada
 *       500:
 *         description: Erro ao deletar foto

 * /photos/type/{type}:
 *   get:
 *     tags:
 *       - Fotos
 *     summary: Lista fotos por tipo (user ou lease)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: type
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           enum: [user, lease]
 *     responses:
 *       200:
 *         description: Lista de fotos por tipo retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Photo'
 *       400:
 *         description: Tipo inválido (deve ser 'user' ou 'lease')
 *       500:
 *         description: Erro ao buscar fotos por tipo

 * components:
 *   schemas:
 *     Photo:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *         photo:
 *           type: string
 *           description: URL ou base64 da foto
 *         user:
 *           type: object
 *           nullable: true
 *           properties:
 *             id:
 *               type: string
 *               format: uuid
 *             name:
 *               type: string
 *             email:
 *               type: string
 *             userType:
 *               type: string
 *               enum: [ADMINISTRATOR, CLEANING, MAINTENANCE, RECEPTIONIST]
 *         Lease:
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
 *             capacity:
 *               type: integer
 *             status:
 *               type: string
 *               enum: [ACTIVE, INACTIVE]
 */