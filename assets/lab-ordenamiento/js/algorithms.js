/* =========================================================
   SortLab · Definición de algoritmos
   Cada algoritmo es un generador que MODIFICA el arreglo
   y emite (yield) pasos con la forma:
   { t: 'cmp'|'swap'|'write'|'sorted'|'info',
     a: [índices activos], p: índice especial (pivote/min/key),
     range: [inicio, finExclusivo], line: 'etiqueta', msg: 'texto' }
   Las etiquetas de línea se definen en el código Java con //#etiqueta
   ========================================================= */

const range = (a, b) => Array.from({ length: Math.max(0, b - a) }, (_, i) => a + i);
const short = (arr) => arr.length > 10 ? `${arr.slice(0, 10).join(', ')}, …` : arr.join(', ');

/* ---------------- Merge Sort helpers ---------------- */
function* mergeSortGen(a, l, r) {
  if (l < r) {
    const m = Math.floor((l + r) / 2);
    yield { t: 'info', range: [l, r + 1], line: 'split', msg: `Dividimos [${l}..${r}] en [${l}..${m}] y [${m + 1}..${r}]` };
    yield* mergeSortGen(a, l, m);
    yield* mergeSortGen(a, m + 1, r);
    yield* mergeGen(a, l, m, r);
  } else {
    yield { t: 'info', a: [l], range: [l, r + 1], line: 'call', msg: `Subarreglo [${l}] de un solo elemento: ya está ordenado (caso base)` };
  }
}
function* mergeGen(a, l, m, r) {
  const L = a.slice(l, m + 1), R = a.slice(m + 1, r + 1);
  const rg = [l, r + 1];
  yield { t: 'info', range: rg, line: 'copy', msg: `Mezclamos L = [${short(L)}] y R = [${short(R)}]` };
  let i = 0, j = 0, k = l;
  while (i < L.length && j < R.length) {
    yield { t: 'cmp', a: [k, m + 1 + j], range: rg, line: 'cmp', msg: `¿L[${i}] (${L[i]}) <= R[${j}] (${R[j]})?` };
    if (L[i] <= R[j]) {
      a[k] = L[i];
      yield { t: 'write', a: [k], range: rg, line: 'takeL', msg: `Sí → arr[${k}] = ${L[i]} (tomado de L)` };
      i++;
    } else {
      a[k] = R[j];
      yield { t: 'write', a: [k], range: rg, line: 'takeR', msg: `No → arr[${k}] = ${R[j]} (tomado de R)` };
      j++;
    }
    k++;
  }
  while (i < L.length) {
    a[k] = L[i];
    yield { t: 'write', a: [k], range: rg, line: 'restL', msg: `Copiamos lo que queda de L: arr[${k}] = ${L[i]}` };
    i++; k++;
  }
  while (j < R.length) {
    a[k] = R[j];
    yield { t: 'write', a: [k], range: rg, line: 'restR', msg: `Copiamos lo que queda de R: arr[${k}] = ${R[j]}` };
    j++; k++;
  }
}

/* ---------------- Quick Sort helpers ---------------- */
function* quickGen(a, lo, hi) {
  if (lo < hi) {
    yield { t: 'info', range: [lo, hi + 1], line: 'call', msg: `quickSort(arr, ${lo}, ${hi}): trabajamos en el subarreglo [${lo}..${hi}]` };
    const p = yield* partitionGen(a, lo, hi);
    yield { t: 'sorted', a: [p], line: 'pi', msg: `El pivote ${a[p]} quedó en su posición final (${p}). Menores a la izquierda, mayores a la derecha.` };
    yield* quickGen(a, lo, p - 1);
    yield* quickGen(a, p + 1, hi);
  } else if (lo === hi) {
    yield { t: 'sorted', a: [lo], line: 'call', msg: `Subarreglo de un elemento [${lo}]: ya está en su lugar` };
  }
}
function* partitionGen(a, lo, hi) {
  const pivot = a[hi];
  const rg = [lo, hi + 1];
  let i = lo - 1;
  yield { t: 'info', p: hi, range: rg, line: 'pivot', msg: `Elegimos como pivote el último elemento: arr[${hi}] = ${pivot}` };
  for (let j = lo; j < hi; j++) {
    yield { t: 'cmp', a: [j], p: hi, range: rg, line: 'cmp', msg: `¿arr[${j}] (${a[j]}) < pivote (${pivot})?` };
    if (a[j] < pivot) {
      i++;
      [a[i], a[j]] = [a[j], a[i]];
      yield { t: 'swap', a: [i, j], p: hi, range: rg, line: 'swap', msg: `Sí → i = ${i}; intercambiamos arr[${i}] y arr[${j}]` };
    }
  }
  [a[i + 1], a[hi]] = [a[hi], a[i + 1]];
  yield { t: 'swap', a: [i + 1, hi], p: i + 1, range: rg, line: 'place', msg: `Colocamos el pivote ${pivot} en la posición ${i + 1}` };
  return i + 1;
}

/* ---------------- Heap Sort helpers ---------------- */
function* heapifyGen(a, n, i) {
  let largest = i;
  const l = 2 * i + 1, r = 2 * i + 2;
  const rg = [0, n];
  yield { t: 'info', p: i, range: rg, line: 'hinit', msg: `heapify(i = ${i}): padre ${a[i]}, hijos en posiciones ${l} y ${r}` };
  if (l < n) {
    yield { t: 'cmp', a: [l, largest], p: i, range: rg, line: 'cmpL', msg: `¿Hijo izquierdo arr[${l}] (${a[l]}) > arr[${largest}] (${a[largest]})?` };
    if (a[l] > a[largest]) largest = l;
  }
  if (r < n) {
    yield { t: 'cmp', a: [r, largest], p: i, range: rg, line: 'cmpR', msg: `¿Hijo derecho arr[${r}] (${a[r]}) > arr[${largest}] (${a[largest]})?` };
    if (a[r] > a[largest]) largest = r;
  }
  if (largest !== i) {
    [a[i], a[largest]] = [a[largest], a[i]];
    yield { t: 'swap', a: [i, largest], range: rg, line: 'hswap', msg: `El hijo ${a[i]} es mayor que el padre → intercambiamos posiciones ${i} y ${largest}` };
    yield* heapifyGen(a, n, largest);
  }
}

/* =========================================================
   Catálogo de algoritmos
   ========================================================= */
const ALGORITHMS = {
  bubble: {
    name: 'Burbuja', en: 'Bubble Sort', file: 'BubbleSort.java', color: '#60a5fa', icon: '🫧',
    category: 'Simple', best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: true, inPlace: true,
    desc: 'Recorre el arreglo repetidamente comparando pares de elementos adyacentes e intercambiándolos si están en el orden incorrecto. Los elementos mayores "suben" hacia el final como burbujas en el agua.',
    how: [
      'Compara arr[j] con su vecino arr[j+1].',
      'Si arr[j] > arr[j+1], los intercambia.',
      'Al final de cada pasada el mayor queda en su posición final.',
      'Si en una pasada no hubo intercambios, el arreglo ya está ordenado.'
    ],
    pros: ['Muy fácil de entender e implementar', 'Estable e in-place (no usa memoria extra)', 'Con la bandera swapped detecta arreglos ordenados en O(n)'],
    cons: ['Muy lento en arreglos grandes', 'Realiza muchísimos intercambios'],
    use: 'Fines didácticos o arreglos muy pequeños / casi ordenados.',
    code: `public static void bubbleSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n - 1; i++) { //#outer
        boolean swapped = false;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) { //#cmp
                // Intercambiar arr[j] y arr[j+1]
                int temp = arr[j]; //#swap
                arr[j] = arr[j + 1]; //#swap
                arr[j + 1] = temp; //#swap
                swapped = true;
            }
        } //#fixed
        if (!swapped) break; //#break
    }
} //#end`,
    *run(a) {
      const n = a.length;
      for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        yield { t: 'info', range: [0, n - i], line: 'outer', msg: `Pasada ${i + 1}: recorremos las posiciones 0..${n - i - 1}` };
        for (let j = 0; j < n - i - 1; j++) {
          yield { t: 'cmp', a: [j, j + 1], line: 'cmp', msg: `¿arr[${j}] (${a[j]}) > arr[${j + 1}] (${a[j + 1]})?` };
          if (a[j] > a[j + 1]) {
            [a[j], a[j + 1]] = [a[j + 1], a[j]];
            swapped = true;
            yield { t: 'swap', a: [j, j + 1], line: 'swap', msg: `Sí → intercambiamos: ahora arr[${j}] = ${a[j]} y arr[${j + 1}] = ${a[j + 1]}` };
          }
        }
        yield { t: 'sorted', a: [n - i - 1], line: 'fixed', msg: `Fin de la pasada ${i + 1}: el ${a[n - i - 1]} "burbujeó" hasta su posición final (${n - i - 1})` };
        if (!swapped) {
          yield { t: 'sorted', a: range(0, n - i - 1), line: 'break', msg: 'No hubo intercambios en esta pasada → el arreglo ya está ordenado (break)' };
          return;
        }
      }
      yield { t: 'sorted', a: [0], line: 'end', msg: 'El último elemento restante también está en su lugar' };
    }
  },

  selection: {
    name: 'Selección', en: 'Selection Sort', file: 'SelectionSort.java', color: '#f472b6', icon: '🎯',
    category: 'Simple', best: 'O(n²)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: false, inPlace: true,
    desc: 'Divide el arreglo en una parte ordenada (izquierda) y otra desordenada (derecha). En cada iteración busca el elemento mínimo de la parte desordenada y lo coloca al final de la parte ordenada.',
    how: [
      'Supone que el mínimo es arr[i].',
      'Recorre el resto buscando un valor menor.',
      'Intercambia el mínimo encontrado con arr[i].',
      'Avanza i y repite hasta el final.'
    ],
    pros: ['Hace como máximo n−1 intercambios', 'Simple de implementar', 'Útil cuando escribir en memoria es costoso'],
    cons: ['Siempre O(n²), incluso si ya está ordenado', 'No es estable'],
    use: 'Cuando se quiere minimizar el número de intercambios/escrituras.',
    code: `public static void selectionSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n - 1; i++) { //#outer
        int minIdx = i; //#init
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) { //#cmp
                minIdx = j; //#newmin
            }
        }
        // Colocar el mínimo en la posición i
        int temp = arr[minIdx]; //#swap
        arr[minIdx] = arr[i]; //#swap
        arr[i] = temp; //#swap
    } //#fixed
} //#end`,
    *run(a) {
      const n = a.length;
      for (let i = 0; i < n - 1; i++) {
        let min = i;
        yield { t: 'info', a: [i], p: min, range: [i, n], line: 'init', msg: `Posición ${i}: suponemos que el mínimo es arr[${i}] = ${a[i]}` };
        for (let j = i + 1; j < n; j++) {
          yield { t: 'cmp', a: [j], p: min, range: [i, n], line: 'cmp', msg: `¿arr[${j}] (${a[j]}) < mínimo actual (${a[min]})?` };
          if (a[j] < a[min]) {
            min = j;
            yield { t: 'info', p: min, range: [i, n], line: 'newmin', msg: `Sí → nuevo mínimo: ${a[min]} en la posición ${min}` };
          }
        }
        [a[i], a[min]] = [a[min], a[i]];
        yield {
          t: 'swap', a: [i, min], line: 'swap',
          msg: min !== i ? `Intercambiamos el mínimo (${a[i]}) con la posición ${i}` : `El mínimo ya estaba en la posición ${i} (se intercambia consigo mismo)`
        };
        yield { t: 'sorted', a: [i], line: 'fixed', msg: `${a[i]} queda fijo en la posición ${i}` };
      }
      yield { t: 'sorted', a: [n - 1], line: 'end', msg: 'El último elemento es el mayor: ya está en su lugar' };
    }
  },

  insertion: {
    name: 'Inserción', en: 'Insertion Sort', file: 'InsertionSort.java', color: '#34d399', icon: '🃏',
    category: 'Simple', best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: true, inPlace: true,
    desc: 'Construye el arreglo ordenado de un elemento a la vez, igual que cuando ordenas cartas en tu mano: tomas una carta (key) y la insertas en su lugar entre las que ya están ordenadas.',
    how: [
      'Toma key = arr[i] (la siguiente carta).',
      'Desplaza a la derecha los elementos mayores que key.',
      'Inserta key en el hueco que queda.',
      'La parte izquierda siempre está ordenada.'
    ],
    pros: ['Excelente con arreglos pequeños o casi ordenados', 'Estable, in-place y "online"', 'Java lo usa dentro de TimSort para tramos pequeños'],
    cons: ['O(n²) en el caso promedio y peor', 'Muchos desplazamientos si el arreglo está invertido'],
    use: 'Arreglos pequeños (< 50) o casi ordenados; como parte de algoritmos híbridos.',
    code: `public static void insertionSort(int[] arr) {
    int n = arr.length;
    for (int i = 1; i < n; i++) {
        int key = arr[i]; //#key
        int j = i - 1; //#key
        while (j >= 0 && arr[j] > key) { //#cmp
            arr[j + 1] = arr[j]; //#shift
            j--; //#shift
        }
        arr[j + 1] = key; //#insert
    }
} //#end`,
    *run(a) {
      const n = a.length;
      for (let i = 1; i < n; i++) {
        const key = a[i];
        let j = i - 1;
        yield { t: 'info', p: i, range: [0, i + 1], line: 'key', msg: `key = arr[${i}] = ${key}. Lo insertaremos en la parte ordenada [0..${i - 1}]` };
        while (j >= 0) {
          yield { t: 'cmp', a: [j], p: j + 1, range: [0, i + 1], line: 'cmp', msg: `¿arr[${j}] (${a[j]}) > key (${key})?` };
          if (a[j] > key) {
            a[j + 1] = a[j];
            a[j] = key;
            yield { t: 'swap', a: [j, j + 1], p: j, range: [0, i + 1], line: 'shift', msg: `Sí → desplazamos ${a[j + 1]} una posición a la derecha` };
            j--;
          } else break;
        }
        yield { t: 'write', a: [j + 1], range: [0, i + 1], line: 'insert', msg: `Insertamos key (${key}) en la posición ${j + 1}` };
      }
      yield { t: 'sorted', a: range(0, n), line: 'end', msg: 'Todos los elementos fueron insertados en su lugar' };
    }
  },

  shell: {
    name: 'Shell', en: 'Shell Sort', file: 'ShellSort.java', color: '#fbbf24', icon: '🐚',
    category: 'Intermedio', best: 'O(n log n)', avg: 'O(n^1.5)', worst: 'O(n²)', space: 'O(1)', stable: false, inPlace: true,
    desc: 'Mejora de Inserción propuesta por Donald Shell (1959). Compara elementos separados por una distancia "gap" que se reduce progresivamente (n/2, n/4, … 1), moviendo rápido los elementos lejanos a su zona correcta.',
    how: [
      'Empieza con gap = n / 2.',
      'Hace inserción entre elementos separados por gap.',
      'Divide gap entre 2 y repite.',
      'Con gap = 1 es una inserción normal, pero casi sin trabajo.'
    ],
    pros: ['Mucho más rápido que Inserción en la práctica', 'In-place, sin memoria extra', 'Código corto'],
    cons: ['No es estable', 'Su complejidad depende de la secuencia de gaps'],
    use: 'Arreglos medianos donde se necesita algo rápido y sin memoria extra.',
    code: `public static void shellSort(int[] arr) {
    int n = arr.length;
    for (int gap = n / 2; gap > 0; gap /= 2) { //#gap
        for (int i = gap; i < n; i++) {
            int temp = arr[i]; //#temp
            int j = i;
            while (j >= gap && arr[j - gap] > temp) { //#cmp
                arr[j] = arr[j - gap]; //#shift
                j -= gap; //#shift
            }
            arr[j] = temp; //#insert
        }
    }
} //#end`,
    *run(a) {
      const n = a.length;
      for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
        yield { t: 'info', line: 'gap', msg: `Nuevo gap = ${gap}: comparamos elementos separados ${gap} posiciones` };
        for (let i = gap; i < n; i++) {
          const temp = a[i];
          let j = i;
          yield { t: 'info', p: i, line: 'temp', msg: `temp = arr[${i}] = ${temp}` };
          while (j >= gap) {
            yield { t: 'cmp', a: [j - gap], p: j, line: 'cmp', msg: `¿arr[${j - gap}] (${a[j - gap]}) > temp (${temp})?  (gap = ${gap})` };
            if (a[j - gap] > temp) {
              a[j] = a[j - gap];
              a[j - gap] = temp;
              yield { t: 'swap', a: [j - gap, j], p: j - gap, line: 'shift', msg: `Sí → movemos ${a[j]} ${gap} posiciones a la derecha` };
              j -= gap;
            } else break;
          }
          yield { t: 'write', a: [j], line: 'insert', msg: `Colocamos temp (${temp}) en la posición ${j}` };
        }
      }
      yield { t: 'sorted', a: range(0, n), line: 'end', msg: 'Con gap = 1 terminó la última pasada: arreglo ordenado' };
    }
  },

  merge: {
    name: 'Mezcla', en: 'Merge Sort', file: 'MergeSort.java', color: '#a78bfa', icon: '🧩',
    category: 'Eficiente', best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)', stable: true, inPlace: false,
    desc: 'Algoritmo "Divide y vencerás": divide el arreglo a la mitad recursivamente hasta tener subarreglos de 1 elemento, y luego los mezcla (merge) en orden para formar arreglos cada vez más grandes.',
    how: [
      'Divide el arreglo en dos mitades.',
      'Ordena recursivamente cada mitad.',
      'Mezcla las dos mitades ordenadas comparando sus primeros elementos.',
      'Caso base: un arreglo de 1 elemento ya está ordenado.'
    ],
    pros: ['Rendimiento garantizado O(n log n)', 'Estable', 'Ideal para listas enlazadas y datos externos (archivos)'],
    cons: ['Necesita memoria extra O(n)', 'Más lento que Quick Sort en la práctica para arreglos en memoria'],
    use: 'Cuando se necesita estabilidad y rendimiento garantizado. Base de TimSort (Java Collections.sort).',
    code: `public static void mergeSort(int[] arr, int left, int right) {
    if (left < right) { //#call
        int mid = (left + right) / 2; //#split
        mergeSort(arr, left, mid); //#split
        mergeSort(arr, mid + 1, right); //#split
        merge(arr, left, mid, right);
    }
}

private static void merge(int[] arr, int left, int mid, int right) {
    int[] L = Arrays.copyOfRange(arr, left, mid + 1); //#copy
    int[] R = Arrays.copyOfRange(arr, mid + 1, right + 1); //#copy
    int i = 0, j = 0, k = left;
    while (i < L.length && j < R.length) {
        if (L[i] <= R[j]) { //#cmp
            arr[k++] = L[i++]; //#takeL
        } else {
            arr[k++] = R[j++]; //#takeR
        }
    }
    while (i < L.length) arr[k++] = L[i++]; //#restL
    while (j < R.length) arr[k++] = R[j++]; //#restR
} //#end`,
    *run(a) {
      yield* mergeSortGen(a, 0, a.length - 1);
      yield { t: 'sorted', a: range(0, a.length), line: 'end', msg: 'Todas las mezclas terminaron: arreglo ordenado' };
    }
  },

  quick: {
    name: 'Rápido', en: 'Quick Sort', file: 'QuickSort.java', color: '#f87171', icon: '⚡',
    category: 'Eficiente', best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)', stable: false, inPlace: true,
    desc: 'Algoritmo "Divide y vencerás": elige un pivote y particiona el arreglo de modo que los menores queden a su izquierda y los mayores a su derecha. Luego ordena recursivamente cada parte. (Partición de Lomuto)',
    how: [
      'Elige un pivote (aquí, el último elemento).',
      'Recorre el subarreglo moviendo a la izquierda los menores al pivote.',
      'Coloca el pivote entre ambos grupos: ya está en su lugar final.',
      'Repite recursivamente en la izquierda y la derecha.'
    ],
    pros: ['Muy rápido en la práctica (buena localidad de caché)', 'In-place', 'Java usa Dual-Pivot Quicksort en Arrays.sort(int[])'],
    cons: ['Peor caso O(n²) con malos pivotes (p. ej. arreglo ya ordenado)', 'No es estable', 'Recursivo'],
    use: 'Ordenamiento general de tipos primitivos en memoria.',
    code: `public static void quickSort(int[] arr, int low, int high) {
    if (low < high) { //#call
        int pi = partition(arr, low, high); //#pi
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}

private static int partition(int[] arr, int low, int high) {
    int pivot = arr[high]; //#pivot
    int i = low - 1; //#pivot
    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) { //#cmp
            i++; //#swap
            int temp = arr[i]; //#swap
            arr[i] = arr[j]; //#swap
            arr[j] = temp; //#swap
        }
    }
    int temp = arr[i + 1]; //#place
    arr[i + 1] = arr[high]; //#place
    arr[high] = temp; //#place
    return i + 1;
} //#end`,
    *run(a) {
      yield* quickGen(a, 0, a.length - 1);
      yield { t: 'sorted', a: range(0, a.length), line: 'end', msg: 'Todas las particiones terminaron: arreglo ordenado' };
    }
  },

  heap: {
    name: 'Montículo', en: 'Heap Sort', file: 'HeapSort.java', color: '#22d3ee', icon: '🌳',
    category: 'Eficiente', best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n log n)', space: 'O(1)', stable: false, inPlace: true,
    desc: 'Convierte el arreglo en un Max-Heap: un árbol binario (guardado en el mismo arreglo) donde cada padre es mayor que sus hijos. Luego extrae repetidamente el máximo (la raíz arr[0]) y lo coloca al final.',
    how: [
      'Fase 1: construye un Max-Heap con heapify desde n/2−1 hasta 0.',
      'Los hijos de i están en 2i+1 y 2i+2.',
      'Fase 2: intercambia la raíz (máximo) con el último elemento.',
      'Reduce el heap y vuelve a aplicar heapify en la raíz.'
    ],
    pros: ['O(n log n) garantizado', 'In-place: memoria O(1)', 'Base de las colas de prioridad (PriorityQueue)'],
    cons: ['No es estable', 'En la práctica es más lento que Quick Sort (mala localidad de caché)'],
    use: 'Cuando se necesita O(n log n) garantizado sin memoria extra.',
    code: `public static void heapSort(int[] arr) {
    int n = arr.length;
    // Fase 1: construir el Max-Heap
    for (int i = n / 2 - 1; i >= 0; i--) //#build
        heapify(arr, n, i); //#build
    // Fase 2: extraer el máximo uno a uno
    for (int i = n - 1; i > 0; i--) { //#extract
        int temp = arr[0]; //#swapRoot
        arr[0] = arr[i]; //#swapRoot
        arr[i] = temp; //#swapRoot
        heapify(arr, i, 0); //#reheap
    }
} //#end

private static void heapify(int[] arr, int n, int i) {
    int largest = i; //#hinit
    int l = 2 * i + 1; //#hinit
    int r = 2 * i + 2; //#hinit
    if (l < n && arr[l] > arr[largest]) largest = l; //#cmpL
    if (r < n && arr[r] > arr[largest]) largest = r; //#cmpR
    if (largest != i) {
        int swap = arr[i]; //#hswap
        arr[i] = arr[largest]; //#hswap
        arr[largest] = swap; //#hswap
        heapify(arr, n, largest);
    }
}`,
    *run(a) {
      const n = a.length;
      yield { t: 'info', line: 'build', msg: 'Fase 1: construimos un Max-Heap (cada padre debe ser mayor que sus hijos)' };
      for (let i = Math.floor(n / 2) - 1; i >= 0; i--) yield* heapifyGen(a, n, i);
      yield { t: 'info', line: 'extract', msg: `Max-Heap listo: el máximo (${a[0]}) está en la raíz arr[0]. Fase 2: extracción` };
      for (let i = n - 1; i > 0; i--) {
        [a[0], a[i]] = [a[i], a[0]];
        yield { t: 'swap', a: [0, i], range: [0, i + 1], line: 'swapRoot', msg: `Movemos el máximo (${a[i]}) de la raíz a la posición ${i}` };
        yield { t: 'sorted', a: [i], line: 'reheap', msg: `${a[i]} queda fijo. Re-heapificamos los primeros ${i} elementos` };
        yield* heapifyGen(a, i, 0);
      }
      yield { t: 'sorted', a: [0], line: 'end', msg: 'Solo queda la raíz: arreglo ordenado' };
    }
  }
};

/* Procesa los marcadores //#etiqueta del código Java */
for (const key of Object.keys(ALGORITHMS)) {
  const algo = ALGORITHMS[key];
  const lines = algo.code.split('\n');
  algo.lineMap = {};
  algo.cleanLines = lines.map((ln, i) => {
    const m = ln.match(/\s*\/\/#(\w+)\s*$/);
    if (m) {
      (algo.lineMap[m[1]] ||= []).push(i + 1);
      return ln.slice(0, m.index);
    }
    return ln;
  });
  algo.cleanCode = algo.cleanLines.join('\n');
}
