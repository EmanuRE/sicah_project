// offline_db/indexeddb.js

const indexedDBLecturas = (() => {
  const DB_NAME = 'sicah_offline';
  const STORE_NAME = 'lecturas';
  const VERSION = 1;

  let db;

  // Abre la base de datos o la crea si no existe
  function abrirDB() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, VERSION);

      request.onerror = () => reject('❌ Error al abrir IndexedDB');

      request.onsuccess = () => {
        db = request.result;
        resolve();
      };

      request.onupgradeneeded = (e) => {
        db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, {
            keyPath: 'id',
            autoIncrement: true
          });
          // Se pueden agregar índices si se requiere
        }
      };
    });
  }

  // Agrega una nueva lectura
  function add(lectura) {
    return new Promise(async (resolve, reject) => {
      try {
        await abrirDB();
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        const req = store.add(lectura);

        req.onsuccess = () => resolve();
        req.onerror = () => reject('❌ Error al guardar lectura offline');
      } catch (err) {
        reject(err);
      }
    });
  }

  // Obtiene todas las lecturas almacenadas
  function getAll() {
    return new Promise(async (resolve, reject) => {
      try {
        await abrirDB();
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.getAll();

        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject('❌ Error al leer lecturas offline');
      } catch (err) {
        reject(err);
      }
    });
  }

  // Elimina una lectura por ID
  function deleteById(id) {
    return new Promise(async (resolve, reject) => {
      try {
        await abrirDB();
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        const req = store.delete(id);

        req.onsuccess = () => resolve();
        req.onerror = () => reject('❌ Error al eliminar lectura sincronizada');
      } catch (err) {
        reject(err);
      }
    });
  }

  // Cuenta las lecturas pendientes
  function count() {
    return new Promise(async (resolve, reject) => {
      try {
        await abrirDB();
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.count();

        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(0);
      } catch (err) {
        reject(0);
      }
    });
  }

  // Exporta las funciones como API pública
  return {
    add,
    getAll,
    delete: deleteById,
    count
  };
})();
