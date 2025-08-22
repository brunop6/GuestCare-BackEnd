/**
 * @openapi
 * tags:
 *   - name: Dashboard
 *     description: Endpoints relacionados às estatísticas do dashboard

 * /dashboard/{adminId}:
 *   get:
 *     tags:
 *       - Dashboard
 *     summary: Busca estatísticas do dashboard para um administrador
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: adminId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Estatísticas retornadas com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DashboardStats'
 *       401:
 *         description: Usuário não autenticado
 *       403:
 *         description: Acesso negado
 *       500:
 *         description: Erro ao buscar estatísticas

 * components:
 *   schemas:
 *     DashboardStats:
 *       type: object
 *       properties:
 *         totalLeases:
 *           type: integer
 *           description: Total de locações do administrador
 *         totalGuests:
 *           type: integer
 *           description: Total de hóspedes do administrador
 *         activeReservations:
 *           type: integer
 *           description: Total de reservas ativas (confirmadas)
 *         pendingServices:
 *           type: integer
 *           description: Total de serviços pendentes (não completados)
 *         totalDecorations:
 *           type: integer
 *           description: Total de decorações do administrador
 */