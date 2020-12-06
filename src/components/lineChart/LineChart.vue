<template>
  <canvas id="doughnut" />
</template>

<script lang="ts">
import { /*Options,*/ Vue } from 'vue-class-component'

export default class LineChart extends Vue {}
/*
import { Options, Vue } from 'vue-class-component'
import Chart from 'chart.js'

@Options({
  props: {
    labels: {
      type: [String],
      default: []
    },
    colors: {
      type: [String],
      default: []
    },
    data: {
      type: [Number],
      default: []
    }
  },
  mounted() {
    this.createChart({
      datasets: [
        {
          data: this.data,
          backgroundColor: this.colors
        }
      ],
      labels: this.labels
    })
  }
})
export default class LineChart extends Vue {*/

  /*@Prop({
    default: () => {
      return Chart.defaults.doughnut
    }
  })*/
  /*readonly options: object | undefined 

  createChart(chartData: object) {
    const canvas = document.getElementById('doughnut') as HTMLCanvasElement
    const options = {
      type: 'doughnut',
      data: chartData,
      options: this.options
    }
    new Chart(canvas, options)
  }
}*/
</script>