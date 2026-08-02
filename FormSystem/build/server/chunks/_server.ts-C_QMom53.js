const SDK_JS = `// FormSystem Embed SDK
(function(global) {
  'use strict';

  function FormSystemEmbed(options) {
    this.formId = options.formId;
    this.container = typeof options.container === 'string'
      ? document.querySelector(options.container)
      : options.container;
    this.baseUrl = options.baseUrl || window.location.origin;
    this.height = options.height || '600px';
    this.onSubmit = options.onSubmit || null;
  }

  FormSystemEmbed.prototype.render = function() {
    if (!this.container) {
      console.error('FormSystem: container not found');
      return;
    }
    var iframe = document.createElement('iframe');
    iframe.src = this.baseUrl + '/form/' + this.formId;
    iframe.style.width = '100%';
    iframe.style.height = this.height;
    iframe.style.border = 'none';
    iframe.style.overflow = 'hidden';
    iframe.setAttribute('allowfullscreen', '');

    var self = this;
    window.addEventListener('message', function(e) {
      if (e.origin !== self.baseUrl) return;
      if (e.data && e.data.type === 'formSubmitted') {
        if (self.onSubmit) self.onSubmit(e.data.entryId);
      }
    });

    this.container.appendChild(iframe);
    this._iframe = iframe;
    return this;
  };

  FormSystemEmbed.prototype.destroy = function() {
    if (this._iframe && this._iframe.parentNode) {
      this._iframe.parentNode.removeChild(this._iframe);
    }
  };

  global.FormSystemEmbed = FormSystemEmbed;

  // Auto-init for data-formsystem-form-id attributes
  document.addEventListener('DOMContentLoaded', function() {
    var containers = document.querySelectorAll('[data-formsystem-form-id]');
    containers.forEach(function(el) {
      new FormSystemEmbed({
        formId: el.getAttribute('data-formsystem-form-id'),
        container: el,
        baseUrl: el.getAttribute('data-formsystem-base-url') || window.location.origin,
        height: el.getAttribute('data-formsystem-height') || '600px',
      }).render();
    });
  });
})(window);
`;
const GET = async () => {
  return new Response(SDK_JS, {
    headers: {
      "Content-Type": "application/javascript; charset=utf-8",
      "Cache-Control": "public, max-age=3600"
    }
  });
};

export { GET };
//# sourceMappingURL=_server.ts-C_QMom53.js.map
