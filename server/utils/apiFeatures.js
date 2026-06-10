class APIFeatures {
  constructor(query, queryString) {
    this.query = query;
    this.queryString =
      queryString;
  }

  filter() {
    const queryObj = {
      ...this.queryString,
    };

    delete queryObj.search;

    this.query =
      this.query.find(queryObj);

    return this;
  }

  search() {
    if (this.queryString.search) {
      this.query =
        this.query.find({
          title: {
            $regex:
              this.queryString.search,
            $options: "i",
          },
        });
    }

    return this;
  }
}

module.exports = APIFeatures;