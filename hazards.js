'use strict';

{
  const WIDTH = 1000;
  const HEIGHT = 600;
  const ICONS = { notification: '●', tab: '▣', file: '▤' };
  const items = new Map();
  let drag = null;

  globalThis.Hazards = {
    render(container, state) {
      const active = state.screen === 'round' ? state.activeHazards : [];

      // 같은 라운드를 다시 시작하면 ID가 같아도 이전 드래그를 해제한다.
      for (const [id, { hazard, element }] of items) {
        if (active.includes(hazard)) continue;
        if (drag?.element === element) {
          const { pointerId } = drag;
          drag = null;
          if (element.hasPointerCapture(pointerId)) element.releasePointerCapture(pointerId);
        }
        element.remove();
        items.delete(id);
      }

      for (const hazard of active) {
        const { config, rect } = hazard;
        const { id, kind, text } = config;
        let element = items.get(id)?.element;
        if (!element) {
          element = document.createElement(kind === 'notification' ? 'button' : 'div');
          element.className = 'hazard ' + kind;
          element.dataset.id = id;
          const icon = document.createElement('span');
          icon.className = 'hazard-icon';
          icon.setAttribute('aria-hidden', 'true');
          icon.textContent = ICONS[kind];
          const label = document.createElement('span');
          label.className = 'hazard-label';
          label.textContent = text;
          element.append(icon, label);
          if (kind === 'tab') {
            const button = document.createElement('button');
            button.className = 'dismiss';
            button.type = 'button';
            button.setAttribute('aria-label', text + ' 탭 닫기');
            button.textContent = '×';
            element.append(button);
          } else if (kind === 'notification') {
            element.type = 'button';
            element.setAttribute('aria-label', text + ' 알림 닫기');
          } else {
            element.setAttribute('aria-label', text + ' 파일 드래그');
          }
          container.append(element);
          items.set(id, { hazard, element });
        }
        element.style.left = rect.x / WIDTH * 100 + '%';
        element.style.top = rect.y / HEIGHT * 100 + '%';
        element.style.width = rect.width / WIDTH * 100 + '%';
        element.style.height = rect.height / HEIGHT * 100 + '%';
      }
    },

    bind(container, handlers) {
      container.addEventListener('click', event => {
        const action = event.target.closest('.notification, .tab .dismiss');
        if (action) handlers.onDismiss(action.closest('.hazard').dataset.id);
      });

      container.addEventListener('pointerdown', event => {
        const element = event.target.closest('.hazard.file');
        if (!element || event.button !== 0 || drag) return;
        const id = element.dataset.id;
        const item = items.get(id);
        if (item?.element !== element) return;
        event.preventDefault();
        const rect = item.hazard.rect;
        const bounds = container.getBoundingClientRect();
        drag = {
          id, element, pointerId: event.pointerId, start: { ...rect },
          offsetX: (event.clientX - bounds.left) * WIDTH / bounds.width - rect.x,
          offsetY: (event.clientY - bounds.top) * HEIGHT / bounds.height - rect.y
        };
        element.setPointerCapture(event.pointerId);
        element.classList.add('dragging');
      });

      // 마지막 이동 이벤트 이후 놓은 좌표까지 반영한 뒤 드롭을 판정한다.
      for (const type of ['pointermove', 'pointerup', 'pointercancel', 'lostpointercapture']) {
        container.addEventListener(type, event => {
          if (!drag || event.pointerId !== drag.pointerId) return;
          const { id, element, start, offsetX, offsetY } = drag;
          if (type !== 'pointermove') {
            drag = null;
            element.classList.remove('dragging');
          }
          if (type === 'pointercancel' || type === 'lostpointercapture') {
            handlers.onMove(id, start);
            return;
          }
          const bounds = container.getBoundingClientRect();
          handlers.onMove(id, {
            ...start,
            x: (event.clientX - bounds.left) * WIDTH / bounds.width - offsetX,
            y: (event.clientY - bounds.top) * HEIGHT / bounds.height - offsetY
          });
          if (type === 'pointerup') handlers.onDrop(id);
        });
      }
    }
  };
}
