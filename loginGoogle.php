
<?php

session_start();

header('Content-Type: application/json; charset=utf-8');

require_once("config/db_connect.php");

// ==================================================
// 1. RECEBER TOKEN DO JAVASCRIPT
// ==================================================

$dados = json_decode(file_get_contents("php://input"), true);

if (empty($dados['token'])) {
    echo json_encode([
        "sucesso" => false,
        "mensagem" => "Token do Google não recebido."
    ]);
    exit;
}

$token = $dados['token'];

// ==================================================
// 2. VERIFICAR TOKEN COM O GOOGLE
// ==================================================

$url = "https://oauth2.googleapis.com/tokeninfo?id_token="
     . urlencode($token);

$resposta = file_get_contents($url);

if ($resposta === false) {
    echo json_encode([
        "sucesso" => false,
        "mensagem" => "Não foi possível verificar o login com o Google."
    ]);
    exit;
}

$google = json_decode($resposta, true);

// ==================================================
// 3. VALIDAR DADOS DO TOKEN
// ==================================================

if (
    !isset($google['sub']) ||
    !isset($google['email']) ||
    !isset($google['aud']) ||
    !isset($google['email_verified']) ||
    $google['email_verified'] !== 'true'
) {
    echo json_encode([
        "sucesso" => false,
        "mensagem" => "Token do Google inválido."
    ]);
    exit;
}

$idGoogle = $google['sub'];
$email = $google['email'];

$clientId =
"949242625796-3tqep1q9beie1cn0ivjd32i7o7isb6kn.apps.googleusercontent.com";

// Verificar se pertence ao aplicativo
if ($google['aud'] !== $clientId) {
    echo json_encode([
        "sucesso" => false,
        "mensagem" => "Aplicativo Google inválido."
    ]);
    exit;
}

// ==================================================
// 4. CONECTAR AO BANCO
// ==================================================

$conexao = conectar();

// ==================================================
// 5. PRIMEIRO: PROCURAR PELO ID GOOGLE
// ==================================================

$sql = "SELECT *
        FROM usuarios
        WHERE idGoogle = ?";

$stmt = mysqli_prepare($conexao, $sql);

mysqli_stmt_bind_param($stmt, "s", $idGoogle);
mysqli_stmt_execute($stmt);

$resultado = mysqli_stmt_get_result($stmt);

$usuario = mysqli_fetch_assoc($resultado);

mysqli_stmt_close($stmt);

// ==================================================
// 6. SE NÃO ENCONTROU, PROCURAR PELO E-MAIL
// ==================================================

if (!$usuario) {

    $sql = "SELECT *
            FROM usuarios
            WHERE email = ?";

    $stmt = mysqli_prepare($conexao, $sql);

    mysqli_stmt_bind_param($stmt, "s", $email);
    mysqli_stmt_execute($stmt);

    $resultado = mysqli_stmt_get_result($stmt);

    $usuario = mysqli_fetch_assoc($resultado);

    mysqli_stmt_close($stmt);
}

// ==================================================
// 7. VERIFICAR SE O USUÁRIO EXISTE
// ==================================================

if (!$usuario) {

    echo json_encode([
        "sucesso" => false,
        "mensagem" => "Usuário não cadastrado. Procure o gestor."
    ]);

    mysqli_close($conexao);
    exit;
}

// ==================================================
// 8. VERIFICAR SE A CONTA ESTÁ ATIVA
// ==================================================

if ((int) $usuario['ativo'] !== 1) {

    echo json_encode([
        "sucesso" => false,
        "mensagem" => "Sua conta está desativada. Entre em contato com o gestor."
    ]);

    mysqli_close($conexao);
    exit;
}

// ==================================================
// 9. VERIFICAR SE EXISTE OUTRO GOOGLE VINCULADO
// ==================================================

if (
    !empty($usuario['idGoogle']) &&
    $usuario['idGoogle'] !== $idGoogle
) {

    echo json_encode([
        "sucesso" => false,
        "mensagem" => "Este e-mail já está vinculado a outra conta Google."
    ]);

    mysqli_close($conexao);
    exit;
}

// ==================================================
// 10. VINCULAR GOOGLE NO PRIMEIRO LOGIN
// ==================================================

if (empty($usuario['idGoogle'])) {

    $sql = "UPDATE usuarios
            SET idGoogle = ?
            WHERE idUsuario = ?";

    $stmtUpdate = mysqli_prepare($conexao, $sql);

    mysqli_stmt_bind_param(
        $stmtUpdate,
        "si",
        $idGoogle,
        $usuario['idUsuario']
    );

    if (!mysqli_stmt_execute($stmtUpdate)) {

        echo json_encode([
            "sucesso" => false,
            "mensagem" => "Não foi possível vincular sua conta Google."
        ]);

        mysqli_stmt_close($stmtUpdate);
        mysqli_close($conexao);
        exit;
    }

    mysqli_stmt_close($stmtUpdate);
}

// ==================================================
// 11. CRIAR SESSÃO
// ==================================================

session_regenerate_id(true);

$_SESSION['usuarioLogado'] = true;
$_SESSION['idUsuario'] = $usuario['idUsuario'];
$_SESSION['nomeUsuario'] = $usuario['nome'];
$_SESSION['email'] = $usuario['email'];
$_SESSION['tipoUser'] = $usuario['tipoUser'];
$_SESSION['idTurma'] = $usuario['idTurma'];
$_SESSION['idInstituicao'] = $usuario['idInstituicao'];

// ==================================================
// 12. RETORNAR SUCESSO
// ==================================================

echo json_encode([
    "sucesso" => true,
    "usuarioLogado" => $usuario['nome'],
    "tipoUser" => $usuario['tipoUser']
]);

mysqli_close($conexao);

exit;

?>