<script setup lang="ts">
const route = useRoute();
const props = defineProps<{ error: { statusCode?: number; statusMessage?: string } }>();

if (props.error?.statusCode === 404) {
  clearError({ redirect: route.path.startsWith("/hr") ? "/hr" : "/" });
}
</script>
