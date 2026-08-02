const GET = () => {
  const vueComponentCode = `
// FormSystem Vue SDK (#504)
// Installation: npm install @formystem/vue-sdk (or copy this file)
// Usage: import FormEmbed from './FormEmbed.vue'

// FormEmbed.vue
<template>
  <div class="formystem-embed">
    <iframe
      :src="\`/form/\${formId}\`"
      :style="{ width: '100%', border: 'none', minHeight: '400px', height: iframeHeight + 'px' }"
      @load="onLoad"
      ref="iframeRef"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps<{
  formId: number | string
  onSubmit?: (data: Record<string, unknown>) => void
}>()

const iframeRef = ref<HTMLIFrameElement | null>(null)
const iframeHeight = ref(400)

function onLoad() {
  // postMessage listener for form submit events
}

function handleMessage(event: MessageEvent) {
  if (event.data?.type === 'formystem:submit') {
    props.onSubmit?.(event.data.payload)
  }
  if (event.data?.type === 'formystem:resize') {
    iframeHeight.value = event.data.height
  }
}

onMounted(() => {
  window.addEventListener('message', handleMessage)
})
onUnmounted(() => {
  window.removeEventListener('message', handleMessage)
})
<\/script>
`.trim();
  return new Response(vueComponentCode, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": 'attachment; filename="FormEmbed.vue"'
    }
  });
};

export { GET };
//# sourceMappingURL=_server.ts-Dfcv7nXA.js.map
