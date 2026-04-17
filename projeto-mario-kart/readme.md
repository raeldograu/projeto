<h1>Desafio de projeto: RPG de Luta no Terminal (Marvel.JS)</h1>

<table>
    <tr>
        <td>
            <b>Objetivo:</b>
            <p>Este projeto tem como objetivo criar um jogo de luta em estilo RPG que roda diretamente no terminal, utilizando JavaScript. Dois personagens se enfrentam em turnos, utilizando atributos como ataque e defesa, até que a vida de um deles chegue a zero.</p>
        </td>
    </tr>
</table>

<h2>Personagens</h2>

<table style="border-collapse: collapse; width: 600px; margin: 0 auto;">
    <tr>
        <td style="border: 1px solid black; text-align: center;">
            <p>Homem de Ferro</p>
        </td>
        <td style="border: 1px solid black; text-align: center;">
            <p>Vida: 20</p>
            <p>Ataque: 5</p>
            <p>Defesa: 3</p>
        </td>
    </tr>
    <tr>
        <td style="border: 1px solid black; text-align: center;">
            <p>Capitão América</p>
        </td>
        <td style="border: 1px solid black; text-align: center;">
            <p>Vida: 20</p>
            <p>Ataque: 4</p>
            <p>Defesa: 4</p>
        </td>
    </tr>
</table>

<h3>🕹️ Regras & mecânicas:</h3>

<b>Jogadores:</b>

<input type="checkbox" />
<label>O sistema deve receber dois personagens com seus atributos (vida, ataque e defesa)</label>

<b>Sistema de combate:</b>

<ul>
  <li><input type="checkbox" /> <label>O jogo ocorre em turnos até que um dos personagens tenha sua vida zerada</label></li>
  <li><input type="checkbox" /> <label>Antes de cada turno, o jogador deve digitar "start" no terminal para continuar</label></li>
  <li><input type="checkbox" /> <label>A cada turno, ambos os personagens atacam</label></li>
  <li><input type="checkbox" /> <label>O ataque é calculado com um dado de 6 lados + atributo de ataque</label></li>
  <li><input type="checkbox" /> <label>A defesa é calculada com um dado de 6 lados + atributo de defesa</label></li>
  <li><input type="checkbox" /> <label>Se o valor de ataque for maior que o de defesa, o dano é a diferença entre eles</label></li>
  <li><input type="checkbox" /> <label>Se o ataque for menor ou igual à defesa, o golpe é defendido</label></li>
</ul>

<b>Condição de vitória:</b>

<input type="checkbox" />
<label>Vence o personagem que permanecer com vida maior que zero ao final da luta</label>