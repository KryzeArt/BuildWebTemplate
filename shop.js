(() => {
  const escape = value => String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);

  window.renderShop = language => {
    const cards = window.SHOP_PRODUCTS.map(product => {
      const name = escape(product.name[language] || product.name.en);
      const cover = escape(product.cover || '');
      return `<a class="store-card" href="${escape(product.url)}">
        <div class="store-card-image">${cover ? `<img src="${cover}" alt="" loading="lazy">` : ''}</div>
        <div class="store-card-name"><h2>${name}</h2></div>
      </a>`;
    }).join('');
    return `<section class="store-shell"><h1 class="sr-only">${language === 'cn' ? '商店' : 'Shop'}</h1>
      <div class="store-grid">${cards}</div>${cards ? '' : `<p class="empty">${language === 'cn' ? '商品即将上线。' : 'Products coming soon.'}</p>`}
    </section>`;
  };
})();
