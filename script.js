let alunos = [];
let alunoSendoEditado = null; 

let ctx = document.getElementById("grafico");
let grafico = new Chart(ctx, {
    type: "bar",
    data: {
        labels: [],
        datasets: [{
            label: "Tabela das Medias",
            borderWidth: 1
        }]
    },
    options: {
        scales: { y: { beginAtZero: true,
             max: 10 } }
    }
});

document.getElementById("formAluno").addEventListener("submit", function(event){
    event.preventDefault();
    
    let nome = document.getElementById("nome").value;
    let nota1 = Number(document.getElementById("nota1").value);
    let nota2 = Number(document.getElementById("nota2").value);
    let nota3 = Number(document.getElementById("nota3").value);
    let nota4 = Number(document.getElementById("nota4").value);

    let media = (nota1 + nota2 + nota3 + nota4) / 4;

    let situacao = media >= 7 ? "Aprovado" : (media >= 5 ? "Recuperação" : "Reprovado");

    const alunoData = { nome, nota1, nota2, nota3,nota4, media, situacao };

    if (alunoSendoEditado !== null) {
        alunos[alunoSendoEditado] = alunoData;
        alunoSendoEditado = null;
        document.querySelector("button[type='submit']").innerText = "Cadastrar";
    } else {
        alunos.push(alunoData);
    }

    atualizarTabela();
    atualizarGrafico();
    this.reset();
});

function atualizarTabela(){
    let tabela = document.getElementById("tabelaAlunos");
    tabela.innerHTML = "";
    
    alunos.forEach(function(aluno, index){
        tabela.innerHTML += `
            <tr>
                <td>${aluno.nome}</td>
                <td>${aluno.nota1}</td>
                <td>${aluno.nota2}</td>        
                <td>${aluno.nota3}</td>
                <td>${aluno.nota4}</td>
                <td>${aluno.media.toFixed(1)}</td>
                <td>${aluno.situacao}</td>
                <td>
                    <button onclick="editarAluno(${index})">Editar</button>
                    <button onclick="removerAluno(${index})">Remover</button>
                </td>
            </tr>
        `;
    });
}

function removerAluno(index) {
    alunos.splice(index, 1); 
    atualizarTabela();
    atualizarGrafico();
}

function editarAluno(index) {
    let aluno = alunos[index];
    
    document.getElementById("nome").value = aluno.nome;
    document.getElementById("nota1").value = aluno.nota1;
    document.getElementById("nota2").value = aluno.nota2;
    document.getElementById("nota3").value = aluno.nota3;
    document.getElementById("nota4").value = aluno.nota4;

    alunoSendoEditado = index;
    document.querySelector("button[type='submit']").innerText = "Salvar Alteração";
}

function atualizarGrafico(){ 
    grafico.data.labels = alunos.map(aluno => aluno.nome);
    grafico.data.datasets[0].data = alunos.map(aluno => aluno.media);
    
    grafico.data.datasets[0].backgroundColor = alunos.map(aluno => {
        if (aluno.situacao === "Aprovado") 
            return "rgba(28, 255, 77, 0.6)";
        
        if (aluno.situacao === "Recuperação") 
            return "rgb(255, 219, 61)";
        
        return "rgba(255, 20, 20, 0.93)"; 
    });

    grafico.update();
}