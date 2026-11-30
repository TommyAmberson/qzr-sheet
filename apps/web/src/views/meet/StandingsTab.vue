<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'

import DivisionStandings from '../../components/DivisionStandings.vue'
import DivisionSteps from '../../components/DivisionSteps.vue'
import { useMeetPage } from '../../meetPage'

/**
 * The Standings tab (FR-017, FR-018): one division's stats for every member of the meet, signed in
 * or a guest, as far as the meet's settings give them; an admin sees everything, with the
 * division's steps, and may look as a viewer. Every division picked shows the first.
 */
const route = useRoute()
const page = useMeetPage()
const { slug, meet, isAdmin, scores, beat, statsHidden, day, dayError } = page
/**
 * A viewer's or coach's results wait for the meet day, which says whether they are shown yet, while it is
 * read; if it can't be, they are read anyway and the API says (research R7, rule 3)
 */
const waiting = computed(() => !scores.value && day.value === null && !dayError.value)
/** The division shown: the one picked, or the meet's first */
const division = computed(() => page.division.value ?? meet.value?.divisions[0] ?? null)

/** An admin looking at the page as its viewers see it (FR-023c) */
const asViewer = computed(() => route.query.as === 'viewer')
/** An admin's steps, where the division's name is, so its standings go untitled */
const steps = computed(() => isAdmin.value && !asViewer.value)

/** Moves after a change here, so the standings are read again */
const reload = ref(0)

/** A division moved: its stats are read again here, and the page reads the meet day */
function moved() {
  reload.value++
  void page.refresh('check')
}

/** The steps moved the meet on: the page reads the meet again, its meet day follows, and the
 * stats are read again here, as after any change the reader makes (research R7, rule 3) */
function movedPhase() {
  void page.reloadMeet()
  reload.value++
}
</script>

<template>
  <div class="standings-tab">
    <p v-if="division === null" class="state-msg">The meet has no divisions yet.</p>
    <p v-else-if="statsHidden" class="state-msg">
      Nothing to see yet: results and standings show once the meet is under way.
    </p>
    <p v-else-if="waiting" class="state-msg">Loading…</p>

    <template v-else-if="meet">
      <p v-if="asViewer" class="viewer-note no-print">
        Previewing as a viewer.
        <router-link :to="{ query: { ...route.query, as: undefined } }">See everything</router-link>
      </p>

      <!-- The division's steps through the day, for its admins (FR-018) -->
      <DivisionSteps
        v-if="steps"
        class="no-print"
        :meet-id="meet.id"
        :slug="slug"
        :phase="meet.phase ?? 'registration'"
        :division="division"
        :beat="beat"
        @moved="moved"
        @phase="movedPhase"
      />

      <DivisionStandings :division="division" :titled="!steps" :reload="reload" />
    </template>
  </div>
</template>

<style scoped>
.state-msg {
  font-size: 0.875rem;
  color: var(--color-text-faint);
}

.viewer-note {
  margin: 0 0 1.25rem;
  font-size: 0.8rem;
  color: var(--color-text-muted);
}
</style>
