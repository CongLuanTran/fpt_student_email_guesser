(() => {
  let table = document.querySelector("#id")

  let abbr = (str) => {
    return str.split(/\s+/)
      .map(word => word[0])
      .join('')
  }

  let normalize = (str) => {
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, '').replace(/Đ/g, 'D').replace(/[^a-z\s]/gi, '')
  }

  let guesser = (row) => {
    let cells = row.querySelectorAll("td")
    let id = cells[2]?.innerText.trim()
    let surname = normalize(cells[3]?.innerText.trim())
    let middlename = normalize(cells[4]?.innerText.trim())
    let firstname = normalize(cells[5]?.innerText.trim())
    const re = /^..[0-1][0-8].*/
    let ending = re.test(id) ? "fpt.edu.vn" : "gmail.com"
    return `${firstname}${abbr(surname)}${abbr(middlename)}.${id}@${ending}`
  }

  if (table) {
    let rows = Array.from(table.querySelectorAll("tr")).slice(1)
    return rows.map(guesser)
  }
})()
