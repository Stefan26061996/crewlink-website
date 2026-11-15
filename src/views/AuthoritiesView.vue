<script setup lang="ts">
	import Button from '../components/Button.vue'
	import ArrowLeft from '../assets/icons/arrows/left.svg'
</script>

<template>
	<nav class="toolbar" aria-label="Seitennavigation">
		<div class="toolbar-content max-width">
			<Button :to="{ name: 'home' }" class="back-button" type="primary">
				<template #icon>
					<ArrowLeft />
				</template>

				Zurück zur Startseite
			</Button>
		</div>
	</nav>

	<div class="main-content max-width">
		<h1>Behörden</h1>
		<p class="secondary">
			Arbeitsplatz für Ordnungsämter und andere Stellen, die Veranstaltungen prüfen.
		</p>

		<section class="text-content">
			<h2>Was Crewlink für Behörden bietet</h2>
			<p>
				Über Crewlink sehen Behörden die Veranstaltungen in ihrem Zuständigkeitsbereich
				an einem Ort – mit den Unterlagen, die Veranstalter einreichen.
			</p>
			<p>
				Die Anmeldung läuft über die dienstliche E-Mail-Domain Ihrer Stelle.
				Danach nutzen Sie den Behörden-Arbeitsplatz in der Crewlink-App auf dem Handy.
			</p>
		</section>

		<section class="text-content cta-block">
			<p>
				Bereit zum Start? Öffnen Sie die App und melden Sie Ihre Stelle an.
			</p>
			<p class="cta">
				<router-link :to="{ name: 'authority-start' }" class="crewlink-button">
					Jetzt als Behörde anmelden
				</router-link>
			</p>
		</section>
	</div>
</template>

<style scoped>
	.cta-block .cta {
		margin-top: 16px;
	}

	.crewlink-button {
		display: inline-block;
		padding: 12px 20px;
		border-radius: var(--container-border-radius);
		background: oklch(from var(--page-background) calc(l * 1.35) calc(c * 1.2) h);
		color: var(--text-primary-color);
		font-weight: 800;
		text-decoration: none;
	}

	.crewlink-button:hover {
		color: var(--text-primary-color);
		filter: brightness(1.08);
	}
</style>
