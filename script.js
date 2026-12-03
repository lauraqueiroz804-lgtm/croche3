 let bannerAtual = 0;

    const banners = document.querySelector(".banner-conteudo");
    const totalBanners = banners.children.length;

    function mudarBanner(direcao) {

      bannerAtual += direcao;

      if (bannerAtual >= totalBanners) {
        bannerAtual = 0;
      }

      if (bannerAtual < 0) {
        bannerAtual = totalBanners - 1;
      }

      banners.style.transform = `translateX(-${bannerAtual * 100}%)`;
    }

    // Passar automaticamente a cada 4 segundos
    setInterval(() => {
      mudarBanner(1);
    }, 4000);