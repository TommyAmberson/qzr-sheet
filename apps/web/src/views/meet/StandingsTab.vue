<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { sameDivision } from '@qzr/shared'

import { getStatsDivisions } from '../../api'
import DivisionStandings from '../../components/DivisionStandings.vue'
import DivisionSteps from '../../components/DivisionSteps.vue'
import { useMeetPage } from '../../meetPage'

/**
 * The Standings tab (FR-017, FR-018): the stats of the division picked, or of every division one
 * after another, for every member of the meet, signed in or a guest, as far as the meet's settings
 * give them; an admin sees everything, with the divisions' steps, and may look as a viewer.
 */
const route = useRoute()
const page = useMeetPage()
const { slug, meet, isAdmin, scores, beat, statsHidden, day, dayError } = page
/**
 * A viewer's or coach's results wait for the meet day, which says whether they are shown yet, while it is
 * read; if it can't be, they are read anyway and the API says (research R7, rule 3)
 */
const waiting = computed(() => !scores.value && day.value === null && !dayError.value)

/** Divisions only stored quizzes name, not the meet, whose standings still show with every division */
const unlisted = ref<string[]>([])
/** The divisions shown: the one picked, or the meet's in its order and then those */
const divisions = computed(() =>
  page.division.value !== null
    ? [page.division.value]
    : [...(meet.value?.divisions ?? []), ...unlisted.value],
)

/** An admin looking at the page as its viewers see it (FR-023c) */
const asViewer = computed(() => route.query.as === 'viewer')
/** An admin's steps, which name a lone division, so its standings go untitled */
const steps = computed(() => isAdmin.value && !asViewer.value)

/** Moves after a change here, so the standings are read again */
const reload = ref(0)

/** The newest read of the unlisted divisions; an older one answering late must not show */
let reads = 0

/** Read which divisions only stored quizzes name, with every division picked */
async function loadUnlisted() {
  const mine = ++reads
  const meetId = meet.value?.id
  if (meetId === undefined || page.division.value !== null || statsHidden.value || waiting.value) {
    unlisted.value = []
    return
  }
  try {
    const listed = meet.value?.divisions ?? []
    const { divisions: named } = await getStatsDivisions(meetId)
    if (mine !== reads) return
    unlisted.value = named
      .map(({ division }) => division)
      .filter((division) => !listed.some((d) => sameDivision(d, division)))
  } catch {
    // The meet's own divisions still show; the next beat asks again
  }
}

// Read on opening and for another pick, then kept current with the standings
watch(
  [() => meet.value?.id, () => meet.value?.divisions, page.division, statsHidden, waiting],
  () => void loadUnlisted(),
  { immediate: true },
)
watch([beat, reload], () => void loadUnlisted())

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
    <p v-if="divisions.length === 0" class="state-msg">The meet has no divisions yet.</p>
    <p v-else-if="statsHidden" class="state-msg">
      Nothing to see yet: results and standings show once the meet is under way.
    </p>
    <p v-else-if="waiting" class="state-msg">Loading…</p>

    <template v-else-if="meet">
      <p v-if="asViewer" class="viewer-note no-print">
        Previewing as a viewer.
        <router-link :to="{ query: { ...route.query, as: undefined } }">See everything</router-link>
      </p>

      <!-- The divisions' steps through the day, for their admins, all together (FR-018) -->
      <DivisionSteps
        v-if="steps"
        class="no-print"
        :meet-id="meet.id"
        :slug="slug"
        :phase="meet.phase ?? 'registration'"
        :division="page.division.value"
        :beat="beat"
        @moved="moved"
        @phase="movedPhase"
      />

      <DivisionStandings
        v-for="division in divisions"
        :key="division"
        :division="division"
        :titled="!steps || divisions.length > 1"
        :reload="reload"
      />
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

/* Each division apart, its name heading it */
.division-standings + .division-standings {
  margin-top: 2.5rem;
}

/* Printed, each division is the statistician's report for it, on pages of its own */
@media print {
  .division-standings + .division-standings {
    margin-top: 0;
    break-before: page;
  }
}
</style>
