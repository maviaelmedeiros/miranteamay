# Gestão de trabalhadores, fornecedores, RDOs e pagamentos

## O que foi reorganizado

O cadastro de trabalhadores agora é a fonte única usada pela Equipe, pelo RDO e pelos pagamentos de mão de obra. O cadastro de fornecedores passa a ser compartilhado entre Cadastros e Obras. Os atalhos de inclusão reaproveitam registros existentes comparando nomes sem diferenciar acentos e caixa; a edição mantém os vínculos por ID, e a exclusão operacional foi substituída por arquivamento para preservar o histórico.

O RDO continua dividido nas cinco abas existentes. A seleção de equipe grava IDs dos trabalhadores, além dos nomes legados para compatibilidade. As compras de materiais e serviços permanecem em Obras; pagamentos de trabalhadores permanecem em Equipe. O status de pagamentos é explícito e inclui “A confirmar”.

## Ordem de uso recomendada

1. **Fornecedores — Cadastros → Fornecedores.** Cadastre cada empresa uma vez; informe área, especialidade e contato quando souber. Depois, escolha o mesmo fornecedor ao registrar uma compra ou serviço em Obras. Não crie um novo cadastro para cada compra.
2. **Trabalhadores — Equipe.** Crie um perfil por pessoa, com vínculo e função. Complete os dados de pagamento somente quando confirmados. Cadastros recuperados de nomes antigos do RDO aparecem como “Conferir dados”.
3. **RDO — Obras → Registro Único.** Registre frente, data e atividades; selecione os trabalhadores já cadastrados. Se incluir alguém pelo atalho, o nome será adicionado ao cadastro central e marcado para conferência.
4. **Pagamentos — Equipe.** Registre o valor de mão de obra, data e serviço/período. Use “Pago” somente após confirmar o pagamento. Se não houver certeza, deixe “A confirmar”. Compras de material ou serviços de fornecedores não devem ser lançados como pagamentos de trabalhador.
5. **Revisão periódica.** Resolva alertas de nomes repetidos, cadastros recuperados, pagamentos sem vínculo/situação e compras antigas sem fornecedor associado antes de arquivar ou consolidar registros.

## Migração e dados antigos

A migração é retrocompatível e roda durante a normalização do banco. Ela tenta ligar registros pelo nome normalizado; só cria a ligação quando encontra uma correspondência única. O nome original do RDO continua preservado, e relações inequívocas recebem IDs. Não há fusão automática de pessoas ou empresas quando o vínculo não é claro.

Situações antigas “A Pagar” são mantidas. “Pago” só é usado quando estava explícito no registro. Valores ausentes ou não reconhecidos viram “A confirmar”; formas conhecidas, como “Pix”, são preservadas em separado e não são tratadas como prova de quitação. Confira comprovantes antes de alterar a situação.

Na validação da cópia de referência — que **não está incluída** neste pacote — havia 45 pagamentos: 6 com situação “A Pagar”, 18 com “Pix” no campo legado e 21 sem esse dado. Os 39 últimos ficam “A confirmar”. Três pagamentos não puderam ser ligados automaticamente a um trabalhador e sete compras/serviços ficaram sem ID de fornecedor; a interface sinaliza esses casos para revisão manual. As duas propostas da referência puderam ser ligadas automaticamente. A migração também recupera nomes antigos usados no RDO como perfis pendentes de conferência.

Antes de carregar um backup real, mantenha uma cópia intacta e teste a migração em uma cópia separada. O pacote contém apenas código e instruções; não contém o arquivo JSON de dados.

## Entrega e validação

- Projeto estático completo, com HTML, CSS, JavaScript, Worker e configuração Cloudflare que já existiam no projeto.
- Sintaxe verificada em `app.js`, `worker.js` e scripts inline das páginas; IDs sem duplicação nas telas revisadas; painéis e botões das cinco abas de Obras conferidos.
- Teste da migração executado em dados sintéticos e, de forma agregada, sobre a cópia de referência sem exibir nem incluir seus dados pessoais ou credenciais.
- Nenhuma publicação, implantação ou alteração em produção foi feita.

## Limite importante de segurança

Esta entrega reorganiza fluxos e dados no front-end; ela **não é uma auditoria de segurança nem torna o site pronto para armazenar dados reais**. A autenticação do front-end e os controles do Worker/backend existentes não foram corrigidos nesta etapa. Antes de usar dados pessoais, chaves PIX ou informações financeiras em produção, revise autenticação/autorização no servidor, segredos, acesso ao armazenamento e regras de implantação. Não publique este pacote sem essa revisão.
