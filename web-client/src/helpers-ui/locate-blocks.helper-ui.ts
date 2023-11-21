export type Container = Row[]

type Row = El[]

type El = {
  index: number
  spaceX: number
  spaceY: number
}

export const locateBlocks = (containerEl: HTMLElement): Container => {
  const container: Container = []
  const containerWidth = containerEl.offsetWidth

  console.log('container width', containerWidth)

  let remainingWidth = containerWidth
  let row: Row = []

  // const childEls = Array.from(containerEl.children)

  const childEls = Array.from(containerEl.children)

  console.log('childEls[0].clientWidth', childEls[0].offsetWidth)

  for (const index of childEls.keys()) {
    const htmlEl = childEls[index] as HTMLElement
    const spaceX = getSpaceX(htmlEl)
    const spaceY = getSpaceY(htmlEl)

    const el: El = {
      index,
      spaceX,
      spaceY
    }

    if (remainingWidth - spaceX >= 0) {
      row.push(el)

      remainingWidth = remainingWidth - spaceX
    } else {
      // предполагается, что
      // spaceX el ( width + marginLeft + marginRight )
      // не может быть больше ширины контейнера

      container.push(row)

      row = []
      row.push(el)
      remainingWidth = containerWidth - spaceX
    }
  }

  if (row.length) {
    container.push(row)
  }

  return container
}

const getSpaceX = (el: HTMLElement): number => {
  const width = el.offsetWidth
  console.log('width', width);
  

  const marginLeft = parseInt(window.getComputedStyle(el).marginLeft)
  const marginRight = parseInt(window.getComputedStyle(el).marginRight)

  return width + marginLeft + marginRight
}

const getSpaceY = (el: HTMLElement): number => {
  const height = el.offsetHeight
  console.log('height', height);

  const marginTop = parseInt(window.getComputedStyle(el).marginTop)
  const marginBottom = parseInt(window.getComputedStyle(el).marginBottom)

  return height + marginTop + marginBottom
}

export const getRowSpaceY = (rowIndex: number, container: Container): number => {
  let max = 0

  for (const el of container[rowIndex]) {
    if (el.spaceY > max) {
      max = el.spaceY
    }
  }

  return max
}
