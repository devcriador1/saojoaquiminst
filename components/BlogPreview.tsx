
import React from 'react';
import type { BlogPost } from '../types';

interface BlogPreviewProps {
  onPostSelect: (post: BlogPost) => void;
}

const BlogCard: React.FC<{ post: BlogPost; onPostSelect: (post: BlogPost) => void; }> = ({ post, onPostSelect }) => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden group h-full flex flex-col">
        <button onClick={() => onPostSelect(post)} className="block text-left w-full h-full">
            <div className="overflow-hidden h-48">
                <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="p-6 flex-grow flex flex-col">
                <p className="text-sm font-semibold text-primary mb-2">{post.category}</p>
                <h3 className="text-xl font-bold text-primary-dark mb-3 group-hover:text-primary transition-colors flex-grow">{post.title}</h3>
                <p className="text-dark/80 leading-relaxed text-sm">{post.excerpt}</p>
            </div>
        </button>
    </div>
);


const BlogPreview: React.FC<BlogPreviewProps> = ({ onPostSelect }) => {
  const posts: BlogPost[] = [
    {
      imageUrl: 'https://images.unsplash.com/photo-1516627145408-4d416b464010?q=80&w=1887&auto=format&fit=crop',
      category: 'DICAS PARA PAIS',
      title: 'Entendendo o Brincar no Autismo: Dicas para Interagir',
      excerpt: 'O brincar é essencial para o desenvolvimento. Aprenda estratégias para se conectar e estimular sua criança no espectro.',
      author: 'Dra. Helena Costa',
      publishedDate: '15 de Julho, 2024',
      content: `
        <p class="mb-4">O ato de brincar é muito mais do que diversão; é a principal forma pela qual as crianças aprendem sobre o mundo, desenvolvem habilidades sociais e exploram sua criatividade. Para crianças no espectro autista, o brincar pode se manifestar de maneiras diferentes, e entender essas particularidades é o primeiro passo para uma interação bem-sucedida.</p>
        <h4 class="font-bold text-lg mb-2">1. Siga a Liderança da Criança</h4>
        <p class="mb-4">Observe os interesses da sua criança. Se ela está fascinada em alinhar carrinhos, entre nesse mundo. Em vez de tentar mudar a brincadeira, participe dela. Você pode alinhar um carrinho também, fazer sons de motor ou criar uma "garagem" para os carrinhos. A conexão começa onde a criança está.</p>
        <h4 class="font-bold text-lg mb-2">2. Use Apoios Visuais</h4>
        <p class="mb-4">Muitas crianças com TEA são pensadoras visuais. Use cartões com figuras ou sequências de passos para brincadeiras mais estruturadas, como montar um quebra-cabeça ou seguir uma receita de massinha. Isso pode reduzir a ansiedade e tornar a atividade mais previsível e agradável.</p>
        <h4 class="font-bold text-lg mb-2">3. Brincadeiras Sensoriais são Aliadas</h4>
        <p class="mb-4">Explore atividades que envolvam os sentidos. Caixas com areia, arroz ou feijão, massinha de modelar, tintas de dedo e bolhas de sabão são excelentes para a exploração sensorial. Essas atividades podem ser calmantes e ajudar na regulação emocional, além de serem muito divertidas.</p>
        <p>Lembre-se, o objetivo não é ter uma brincadeira "perfeita", mas sim criar momentos de conexão, alegria e aprendizado. Celebre cada pequena interação e divirta-se nesse processo de descoberta mútua.</p>
      `
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1581342939026-629d15b03306?q=80&w=1770&auto=format&fit=crop',
      category: 'TERAPIA ABA',
      title: 'O que é ABA? Desmistificando a Análise do Comportamento',
      excerpt: 'Entenda os princípios da terapia ABA e como ela pode ajudar no desenvolvimento de habilidades em crianças com TEA.',
      author: 'Equipe do Instituto São Joaquim',
      publishedDate: '08 de Julho, 2024',
      content: `
        <p class="mb-4">A Análise do Comportamento Aplicada, ou ABA (do inglês, Applied Behavior Analysis), é uma abordagem terapêutica com vasta comprovação científica, considerada padrão-ouro para o tratamento do Transtorno do Espectro Autista. No entanto, muitos mitos ainda cercam essa prática. Vamos esclarecer os pontos principais.</p>
        <h4 class="font-bold text-lg mb-2">Baseada em Ciência e Dados</h4>
        <p class="mb-4">A ABA não é um método único, mas sim uma ciência que utiliza princípios de aprendizagem para ensinar habilidades socialmente relevantes. O núcleo da ABA é a coleta e análise de dados. Cada progresso, por menor que seja, é registrado. Isso permite que os terapeutas entendam o que está funcionando e ajustem o plano de ensino de forma contínua para garantir a eficácia.</p>
        <h4 class="font-bold text-lg mb-2">Foco no Reforço Positivo</h4>
        <p class="mb-4">Contrariando mitos, a ABA moderna é centrada no reforço positivo. Isso significa que, quando a criança emite um comportamento desejado (como fazer contato visual, pedir um brinquedo ou usar o banheiro), ela recebe algo que a motiva (um elogio, um brinquedo, um tempo de brincadeira). Isso aumenta a probabilidade de o comportamento se repetir no futuro. A ideia é tornar o aprendizado uma experiência positiva e motivadora.</p>
        <h4 class="font-bold text-lg mb-2">Não é "Robotizar", é Ensinar</h4>
        <p class="mb-4">O objetivo da ABA não é criar "robôs" ou suprimir a personalidade da criança. Pelo contrário, o objetivo é dar à criança as ferramentas de que ela precisa para se comunicar, interagir, ser mais independente e ter uma melhor qualidade de vida. As habilidades são divididas em pequenos passos e ensinadas de forma sistemática, sempre respeitando o ritmo e a individualidade de cada um. A meta final é a autonomia e a felicidade da criança.</p>
      `
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1604881991720-f91add269bed?q=80&w=1887&auto=format&fit=crop',
      category: 'BEM-ESTAR',
      title: 'Regulação Emocional no TEA: Estratégias de Apoio',
      excerpt: 'Saiba como identificar gatilhos e ajudar sua criança a se regular em momentos de crise sensorial ou emocional.',
      author: 'Carla Vianna, Terapeuta Ocupacional',
      publishedDate: '01 de Julho, 2024',
      content: `
        <p class="mb-4">A desregulação emocional, muitas vezes chamada de "crise" ou "meltdown", é uma resposta intensa a uma sobrecarga sensorial, emocional ou de informação. Não é um "mau comportamento", mas um sinal de que a criança está sobrecarregada e precisa de ajuda. Entender e apoiar a regulação emocional é fundamental para o bem-estar da criança com TEA.</p>
        <h4 class="font-bold text-lg mb-2">1. Identifique os Gatilhos e Sinais Precoces</h4>
        <p class="mb-4">Muitas crises podem ser prevenidas. Observe o que acontece antes de um momento de desregulação. Foi um ambiente muito barulhento? Uma mudança inesperada na rotina? Uma frustração com uma tarefa? Aprenda a reconhecer os sinais sutis de que a criança está começando a ficar sobrecarregada, como balançar o corpo mais rápido, colocar as mãos nos ouvidos ou ficar mais agitada.</p>
        <h4 class="font-bold text-lg mb-2">2. Crie um "Espaço de Acalmar"</h4>
        <p class="mb-4">Ter um cantinho seguro em casa pode fazer toda a diferença. Este espaço deve ser um local de baixa estimulação, com almofadas, talvez um cobertor pesado, fones de ouvido com cancelamento de ruído e alguns objetos sensoriais que a criança ache calmantes. Ensine a criança a usar este espaço quando começar a se sentir sobrecarregada, antes que a crise se instale.</p>
        <h4 class="font-bold text-lg mb-2">3. Co-regulação: Seja a Calma na Tempestade</h4>
        <p class="mb-4">Durante uma crise, a criança não consegue se acalmar sozinha. Ela precisa que você "empreste" sua calma. Fale em um tom de voz baixo e suave, reduza as demandas e o contato visual, e garanta a segurança física. Em vez de dizer "se acalme", você pode validar o sentimento: "Eu vejo que você está muito chateado. Estou aqui com você". Sua presença calma e segura é a ferramenta mais poderosa.</p>
        <p>Aprender sobre regulação emocional é uma jornada. Com paciência, observação e as estratégias certas, você pode ajudar sua criança a navegar por suas emoções e construir resiliência.</p>
      `
    },
  ];

  return (
    <section id="recursos" className="py-20 bg-light">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary-dark">Recursos e Artigos</h2>
          <p className="text-lg text-dark/80 mt-2">Informação de qualidade para apoiar sua jornada.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
                <BlogCard key={index} post={post} onPostSelect={onPostSelect} />
            ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;