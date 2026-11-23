<!--
  GENERERAD KOD – INTE GRANSKAD, INTE ANPASSAD.
  Skriven av en språkmodell ur en enda mening (se PROMPT.md). Modellen fick inte se repot.
  Filen ligger utanför client/ med flit: den ska läsas mot Utposts kod innan något av den flyttas in.
-->
<template>
  <div class="guide-filter">
    <h2>Filtrera guider</h2>

    <div class="chips">
      <div
        v-for="level in levels"
        :key="level.value"
        class="chip"
        :class="{ active: difficulty === level.value }"
        @click="setDifficulty(level.value)"
      >
        {{ level.label }}
      </div>
    </div>

    <input type="range" min="1" max="50" v-model="maxLength" @input="loadGuides" />
    <span>Max {{ maxLength }} km</span>

    <div v-if="loading">Laddar...</div>

    <div class="results">
      <div v-for="guide in filteredGuides" :key="guide.id" class="result" @click="openGuide(guide)">
        <div v-html="highlight(guide.name)"></div>
        <small>{{ guide.length }} km – {{ guide.difficulty }}</small>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'GuideFilter',
  data() {
    return {
      guides: [],
      loading: false,
      difficulty: null,
      maxLength: 50,
      search: this.$route.query.q || '',
      levels: [
        { value: 'easy', label: 'Lätt' },
        { value: 'medium', label: 'Medel' },
        { value: 'hard', label: 'Svår' },
      ],
    }
  },
  computed: {
    filteredGuides() {
      return this.guides.filter((guide) => {
        if (this.difficulty && guide.difficulty !== this.difficulty) return false
        if (guide.length > this.maxLength) return false
        return true
      })
    },
  },
  mounted() {
    this.loadGuides()
  },
  methods: {
    async loadGuides() {
      this.loading = true
      try {
        const res = await fetch('http://localhost:4000/api/guides')
        this.guides = await res.json()
      } catch (e) {
        console.log(e)
      }
      this.loading = false
    },
    setDifficulty(value) {
      this.difficulty = this.difficulty === value ? null : value
    },
    highlight(name) {
      if (!this.search) return name
      return name.replace(new RegExp(this.search, 'gi'), (match) => `<b>${match}</b>`)
    },
    openGuide(guide) {
      window.location.href = '/guides/' + guide.id
    },
  },
}
</script>

<style>
.chips {
  display: flex;
  gap: 8px;
}
.chip {
  padding: 4px 12px;
  border-radius: 16px;
  background: #eee;
  cursor: pointer;
}
.chip.active {
  background: #2d6a4f;
  color: white;
}
.result {
  padding: 8px;
  border-bottom: 1px solid #eee;
  cursor: pointer;
}
</style>
