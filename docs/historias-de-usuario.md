# Histórias de usuário

| Nº | História | Critérios de aceitação | Sprint |
|----|----------|------------------------|--------|
| HU01 | Como **visitante**, quero me cadastrar como cliente, para poder alugar um automóvel. | Informar nome, CPF, RG, endereço, profissão, e-mail e senha. No máximo 3 vínculos (empregador e rendimento). | 2 |
| HU02 | Como **visitante**, quero me cadastrar como agente, para analisar pedidos. | Informar nome, CNPJ, endereço, tipo (Empresa ou Banco), e-mail e senha. | 3 |
| HU03 | Como **usuário**, quero fazer login, para acessar as funções do meu perfil. | Entrar com e-mail e senha. Cada perfil vê o seu menu. | 3 |
| HU04 | Como **cliente**, quero consultar, editar e excluir meu cadastro, para manter meus dados corretos. | Só altera o próprio cadastro. Não exclui se tiver pedidos ou automóveis ligados a ele. | 2 |
| HU05 | Como **agente**, quero consultar os clientes, para conhecer a renda de quem pede um aluguel. | A lista mostra dados e vínculos. A senha não aparece. | 2 |
| HU06 | Como **agente**, quero cadastrar, editar e excluir automóveis, para manter a frota atualizada. | Informar marca, modelo, ano, placa, matrícula e proprietário. Não exclui automóvel com pedidos. | 3 |
| HU07 | Como **cliente**, quero consultar os automóveis, para escolher qual alugar. | Mostra foto e dados de cada automóvel. | 3 |
| HU08 | Como **cliente**, quero criar um pedido de aluguel, para solicitar um automóvel por um período. | A data final não pode ser antes da inicial. O pedido começa "Em análise". | 3 |
| HU09 | Como **cliente**, quero consultar meus pedidos, para acompanhar o status. | Vê somente os próprios pedidos. Pode filtrar por status. | 3 |
| HU10 | Como **cliente**, quero editar um pedido, para corrigir automóvel ou datas. | Somente pedidos "Em análise". | 3 |
| HU11 | Como **cliente**, quero cancelar um pedido, quando eu desistir do aluguel. | Somente pedidos "Em análise" ou "Aprovado". | 3 |
| HU12 | Como **agente**, quero avaliar um pedido, para aprovar ou reprovar o aluguel. | Informar parecer e justificativa. Ficam registrados o agente e a data. | 3 |
| HU13 | Como **agente**, quero confirmar o contrato, para o aluguel entrar em execução. | Somente pedido "Aprovado", pelo agente que avaliou, sem outro aluguel do mesmo automóvel no período. | 3 |
| HU14 | Como **banco**, quero registrar um contrato de crédito, para financiar um pedido. | Somente agente do tipo Banco e pedido aprovado ou em execução. Informar valor, prazo e situação. | 3 |
