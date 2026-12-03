(() => {
  window.bindHomeStory = story => {
    const svg = story?.querySelector('.home-story-line');
    const path = svg?.querySelector('path');
    const gradient = svg?.querySelector('linearGradient');
    if (!path?.getTotalLength || !gradient) return;

    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const covers = [...story.querySelectorAll('.home-story-cover')];
    const heading = story.querySelector('.home-story-heading');
    const services = [...story.querySelectorAll('.home-story-service')];
    const icons = services.map(service => service.querySelector('.home-story-icon'));
    let checkpoints = [];
    let totalLength = 0;
    let storyTop = 0;
    let frame = 0;

    function update() {
      if (!totalLength) return;
      const top = storyTop - window.scrollY;
      const sweep = Math.max(0, Math.min(checkpoints.at(-1).y, window.innerHeight * .64 - top));
      const nextIndex = checkpoints.findIndex(point => point.y >= sweep);
      const next = checkpoints[nextIndex];
      const previous = checkpoints[Math.max(0, nextIndex - 1)];
      const fraction = next.y === previous.y ? 0 : (sweep - previous.y) / (next.y - previous.y);
      const progress = previous.length + (next.length - previous.length) * fraction;

      path.style.strokeDashoffset = motion.matches ? '' : String(totalLength - progress);
      for (const point of checkpoints) {
        point.element?.classList.toggle('is-revealed', motion.matches || progress >= point.length);
      }
    }

    function measure() {
      const {left, top, width, height} = story.getBoundingClientRect();
      if (!width || !height) return;
      storyTop = top + window.scrollY;
      svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
      const blendLength = Math.min(160, Math.max(75, width * .11));
      gradient.setAttribute('y1', String(height - blendLength));
      gradient.setAttribute('y2', String(height));
      const center = (element, anchor = element) => {
        const rect = anchor.getBoundingClientRect();
        // Get the layout position even while the reveal transition offsets the element.
        const translated = getComputedStyle(element).transform;
        const shift = translated === 'none' ? 0 : new DOMMatrixReadOnly(translated).m42;
        return {x: rect.left + rect.width / 2 - left, y: rect.top + rect.height / 2 - top - shift, element};
      };
      const start = {x: -12, y: Math.min(80, Math.max(32, width * .105))};
      const title = {...center(heading), x: Math.max(24, width * .061)};
      const serviceNodes = services.map((service, index) => center(service, icons[index]));
      const mobile = width <= 760;
      const lastServiceX = serviceNodes.at(-1)?.x ?? width * .81;
      const endX = mobile ? Math.min(width * .755, lastServiceX - width * .055) : width * .77;
      const nodes = [
        start,
        ...covers.map(cover => center(cover)),
        title,
        ...serviceNodes,
        {x: endX, y: height + 12}
      ];
      let d = `M ${start.x} ${start.y}`;
      checkpoints = [{...start, length: 0}];
      const curve = (x1, y1, x2, y2, x, y) => { d += ` C ${x1} ${y1} ${x2} ${y2} ${x} ${y}`; };

      nodes.slice(1).forEach((next, index) => {
        const previous = nodes[index];
        const dy = next.y - previous.y;
        const bend = Math.min(width * .22, dy * .72);
        if (previous === start) {
          curve(previous.x + bend * .9, previous.y + dy * .07, next.x - bend * .46, next.y - dy * .31, next.x, next.y);
        } else if (previous.element === covers.at(-1) && next === title) {
          curve(previous.x - bend, previous.y + dy * .45, next.x, next.y - dy * .55, next.x, next.y);
        } else if (previous === title) {
          curve(previous.x, previous.y + dy * .8, next.x - bend, next.y - dy * .16, next.x, next.y);
        } else if (previous.element === services[0] && next.element === services[1] && !mobile) {
          const loop = Math.min(width * .075, dy * .42);
          const middle = (previous.y + next.y) / 2;
          curve(previous.x, middle, previous.x + loop * 2.6, middle + loop, previous.x + loop * 2.35, middle);
          curve(previous.x + loop * 2, middle - loop * .85, next.x - loop * .65, middle - loop * .1, next.x, next.y);
        } else if (previous.element === services.at(-1) && mobile) {
          const innerX = next.x + width * .026;
          const outerX = next.x + width * .074;
          const innerY = previous.y + dy * .42;
          const outerY = previous.y + dy * .76;
          curve(previous.x, previous.y + dy * .15, innerX, innerY - dy * .13, innerX, innerY);
          curve(innerX, innerY + dy * .13, outerX, outerY - dy * .10, outerX, outerY);
          curve(outerX, outerY + dy * .10, next.x + width * .047, next.y - dy * .09, next.x, next.y);
        } else if (previous.element === services.at(-1)) {
          const outerX = Math.min(width * .89, next.x + bend * .45);
          const turnY = next.y - dy * .39;
          const tangent = dy * .2;
          // Both curves meet at the rightmost point with the same downward tangent.
          curve(previous.x - bend * .28, previous.y + dy * .68, outerX, turnY - tangent, outerX, turnY);
          curve(outerX, turnY + tangent, next.x, next.y - dy * .16, next.x, next.y);
        } else {
          const direction = Math.sign(next.x - previous.x) || 1;
          curve(previous.x + bend * direction, previous.y + dy * .32,
            next.x - bend * direction, next.y - dy * .35, next.x, next.y);
        }
        path.setAttribute('d', d);
        checkpoints.push({...next, length: path.getTotalLength()});
      });
      totalLength = checkpoints.at(-1).length;
      path.style.strokeDasharray = motion.matches ? '' : `${totalLength} ${totalLength + 1}`;
      story.classList.toggle('is-drawing', !motion.matches);
      update();
    }

    function onScroll() {
      if (frame || motion.matches) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    }

    const observer = new ResizeObserver(measure);
    observer.observe(story);
    observer.observe(story.previousElementSibling);
    const hero = story.previousElementSibling?.previousElementSibling;
    if (hero) observer.observe(hero);
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', measure);
    motion.addEventListener('change', measure);
    measure();

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      motion.removeEventListener('change', measure);
    };
  };
})();
