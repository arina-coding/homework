class FetchEngine {
  async get(url) {
    try {
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`HTTP error: ${res.status}`);
      }
      const data = await res.json();
      return data;
    } catch (err) {
      console.error("FetchEngine error:", err);
      throw err;
    }
  }
}

class XhrEngine {
  get(url) {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open("GET", url);
      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            resolve(JSON.parse(xhr.responseText));
          } catch (e) {
            reject(new Error("JSON parse error"));
          }
        } else {
          reject(new Error(`HTTP error: ${xhr.status}`));
        }
      };
      xhr.onerror = () => reject(new Error(`Network error: ${xhr.status}`));
      xhr.send();
    });
  }
}

class ApiController {
  constructor(engine) {
    this._engine = engine;
    this._baseUrl = "https://hacker-news.firebaseio.com/v0";
  }

  async _request(path) {
    const url = `${this._baseUrl}${path}`;
    return await this._engine.get(url);
  }

  async getTopStories() {
    const ids = await this._request("/topstories.json");
    console.log(
      `[${this._engine.constructor.name}] Top stories IDs:`,
      ids.slice(0, 5),
    );
    return ids;
  }

  async getItem(id) {
    const item = await this._request(`/item/${id}.json`);
    console.log(`[${this._engine.constructor.name}] Item ${id}:`, item);
    return item;
  }

  async getFirstStories(count = 3) {
    const ids = await this.getTopStories();
    const slice = ids.slice(0, count);
    const stories = [];
    for (const id of slice) {
      const item = await this.getItem(id);
      stories.push(item);
    }
    console.log(
      `[${this._engine.constructor.name}] First ${count} stories:`,
      stories,
    );
    return stories;
  }
}

(async () => {
  console.log("FETCH ENGINE");
  const fetchController = new ApiController(new FetchEngine());
  await fetchController.getFirstStories(3);

  console.log("XHR ENGINE");
  const xhrController = new ApiController(new XhrEngine());
  await xhrController.getFirstStories(3);
})();
