/**
 * @openapi
 * tags:
 *   - name: Usuários
 *     description: Endpoints relacionados aos usuários
 *
 * /users:
 *   get:
 *     tags:
 *       - Usuários
 *     summary: Lista todos os usuários
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de usuários retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/User'
 *       500:
 *         description: Erro ao buscar usuários
 *
 * /users/employees/{adminId}:
 *   get:
 *     tags:
 *       - Usuários
 *     summary: Lista os funcionários de um administrador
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
 *         description: Funcionários encontrados com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/User'
 *       500:
 *         description: Erro ao buscar funcionários
 *
 * /users/{id}:
 *   get:
 *     tags:
 *       - Usuários
 *     summary: Retorna um usuário pelo ID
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
 *         description: Usuário encontrado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       404:
 *         description: Usuário não encontrado
 *       500:
 *         description: Erro ao buscar usuário
 *   put:
 *     tags:
 *       - Usuários
 *     summary: Atualiza um usuário pelo ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - cellphone
 *               - name
 *               - password
 *               - userType
 *               - availableDays
 *               - workshift
 *             properties:
 *               cellphone:
 *                 type: string
 *               name:
 *                 type: string
 *               password:
 *                 type: string
 *               userType:
 *                 type: string
 *                 enum: [ADMINISTRATOR, MAINTENANCE, CLEANING, RECEPTIONIST]
 *               availableDays:
 *                 type: array
 *                 items:
 *                   type: string
 *                   enum: [MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY]
 *               workshift:
 *                 type: array
 *                 items:
 *                   type: string
 *                   pattern: "^[0-9]{1,2}:[0-9]{2}-[0-9]{1,2}:[0-9]{2}$"
 *     responses:
 *       200:
 *         description: Usuário atualizado com sucesso
 *       404:
 *         description: Usuário não encontrado
 *       500:
 *         description: Erro ao atualizar usuário
 * 
 *   delete:
 *     tags:
 *       - Usuários
 *     summary: Deleta um usuário pelo ID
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
 *         description: Usuário deletado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       404:
 *         description: Usuário não encontrado
 *       500:
 *         description: Erro ao deletar usuário
 * 
 * components:
 *  schemas:
 *   User:
 *     type: object
 *     properties:
 *       id:
 *         type: string
 *         format: uuid
 *       cellphone:
 *         type: string
 *       email:
 *         type: string
 *         format: email
 *       name:
 *         type: string
 *       password:
 *         type: string
 *       userType:
 *         type: string
 *         enum: [ADMIN, MAINTENANCE, CLEANING]
 *       availableDays:
 *         type: array
 *         items:
 *           type: string
 *           enum: [MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY]
 *       workshift:
 *         type: array
 *         items:
 *           type: string
 *           pattern: "^[0-9]{1,2}:[0-9]{2}-[0-9]{1,2}:[0-9]{2}$"
 *       adminId:
 *         type: string
 *         format: uuid


 */
