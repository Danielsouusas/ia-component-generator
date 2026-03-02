// 1. Pegar os elementos EXATAMENTE como estão no seu HTML/CSS
let botao = document.querySelector("#btn-gerar")
let inputTexto = document.querySelector(".caixa-texto")
let blocoCodigo = document.querySelector(".bloco-codigo") // Sua tag <p>
let preview = document.querySelector(".resultado-codigo") // Seu <iframe>

let endereco = "https://api.groq.com/openai/v1/chat/completions"
let chave = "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"

async function gerarCodigo() {
    let textoUsuario = inputTexto.value
    
    if (textoUsuario.trim() === "") {
        alert("Chef, descreva o que você quer primeiro!");
        return;
    }

    // Feedback visual para você saber que o clique funcionou
    botao.innerText = "Gerando... ⏳";
    botao.style.opacity = "0.5";
    botao.disabled = true;

    try {
        console.log("Chamando a IA para: " + textoUsuario);

        let resposta = await fetch(endereco, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + chave
            },
            // ... (seu código anterior igual)

            body: JSON.stringify({
                model: "llama-3.3-70b-versatile",
                messages: [
                    {
                        role: "system",
                        content: `Você é um mestre HTML/CSS. 
                        Responda APENAS com código puro, sem explicações. 
                        REGRAS OBRIGATÓRIAS:
                        1. Envolva todo o conteúdo HTML em uma <div class="container-ia">.
                        2. No <style>, adicione: 
                           body, html { margin: 0; padding: 0; height: 100%; display: flex; justify-content: center; align-items: center; background: transparent; }
                           .container-ia { display: flex; justify-content: center; align-items: center; width: 100%; height: 100%; }`
                    },
                    { role: "user", content: textoUsuario }
                ]
            })

// ... (resto do seu código igual)
        })

        let dados = await resposta.json()
        
        if (dados.choices && dados.choices[0]) {
            let codigoIA = dados.choices[0].message.content
            
            // Limpa as crases (```) que a IA coloca e que quebram o HTML
            let codigoLimpo = codigoIA.replace(/```html|```css|```/g, "").trim();

            // 2. MOSTRAR O RESULTADO
            // No parágrafo (texto do código)
            if (blocoCodigo) {
                blocoCodigo.innerText = codigoLimpo;
            }

            // No iframe (o visual acontecendo)
            if (preview) {
                preview.srcdoc = codigoLimpo; 
            }
            
            console.log("Código gerado com sucesso!");
        }

    } catch (erro) {
        console.error("Erro detalhado:", erro)
        alert("Erro na conexão! Verifique sua internet.");
    } finally {
        botao.innerText = "Gerar Código ⚡️";
        botao.style.opacity = "1";
        botao.disabled = false;
    }
}

// 3. OUVINTE DO CLIQUE (O gatilho)
if (botao) {
    botao.onclick = gerarCodigo;
    console.log("Botão configurado e pronto! ✅");
} else {
    console.error("Botão não encontrado! Verifique se o ID no HTML é 'btn-gerar'");
}
// ... (mantenha sua função gerarCodigo lá em cima)

// 3. OUVINTE DO CLIQUE (O gatilho de Gerar)
if (botao) {
    botao.onclick = gerarCodigo;
    console.log("Botão Gerar pronto! ✅");
}

// 4. OUVINTE DO CLIQUE (O gatilho de Copiar) - ADICIONE ISSO AQUI NO FINAL
let botaoCopiar = document.querySelector("#btn-copiar");

if (botaoCopiar) {
    botaoCopiar.onclick = () => {
        let conteudo = blocoCodigo.innerText;

        if (conteudo === "" || conteudo === "O código aparecerá aqui...") {
            alert("Gere um código primeiro, chef!");
            return;
        }

        navigator.clipboard.writeText(conteudo);
        alert("Código copiado para a área de transferência! ✅");
    };
    console.log("Botão Copiar pronto! 📋");
}