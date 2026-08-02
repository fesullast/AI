const SDK_REACT_JS = `// FormSystem React SDK (UMD)
(function(global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory(require('react')) :
  typeof define === 'function' && define.amd ? define(['react'], factory) :
  (global = global || self, global.FormSystemReact = factory(global.React));
}(this, function(React) {
  'use strict';

  function FormEmbed(props) {
    var formId = props.formId;
    var baseUrl = props.baseUrl || window.location.origin;
    var height = props.height || '600px';
    var style = props.style || {};
    var onSubmit = props.onSubmit;

    React.useEffect(function() {
      function handleMessage(e) {
        if (e.origin !== baseUrl) return;
        if (e.data && e.data.type === 'formSubmitted' && onSubmit) {
          onSubmit(e.data.entryId);
        }
      }
      window.addEventListener('message', handleMessage);
      return function() { window.removeEventListener('message', handleMessage); };
    }, [baseUrl, onSubmit]);

    return React.createElement('iframe', {
      src: baseUrl + '/form/' + formId,
      style: Object.assign({ width: '100%', height: height, border: 'none', overflow: 'hidden' }, style),
      allowFullScreen: true,
    });
  }

  return { FormEmbed: FormEmbed };
}));
`;
const GET = async () => {
  return new Response(SDK_REACT_JS, {
    headers: {
      "Content-Type": "application/javascript; charset=utf-8",
      "Cache-Control": "public, max-age=3600"
    }
  });
};

export { GET };
//# sourceMappingURL=_server.ts--IGv33kx.js.map
