import Usuario from './modelsUser';
import Endereco from './modelsEndereco'; 
import CartaoCredito from './modelsCartoes';
import ItemMenu from './modelsMenu';
import Pedido from './modelsMenuOrden';
import ItemPedido from './modelsCarinho';
import Pagamento from './modelsPagamento';
import PremioRoleta from './modelsRolleta';
import PremioUsuario from './modelsUserRoleta';
import TransacaoPonto from './modelsPontos'; 


(async () => {
  await Usuario.sync({ force: true });
  await Endereco.sync({ force: true });
  await CartaoCredito.sync({ force: true });
  await ItemMenu.sync({ force: true });
  await Pedido.sync({ force: true });
  await ItemPedido.sync({ force: true });
  await Pagamento.sync({ force: true });
  await PremioRoleta.sync({ force: true });
  await PremioUsuario.sync({ force: true });
  await TransacaoPonto.sync({ force: true });
})();

