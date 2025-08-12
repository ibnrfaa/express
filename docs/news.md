# News API Spec

## Create News 

**Endpoint** : ` POST /news`

Request Body : 

```json
{
    "Title" : "berita",
    "Content" : "content",
    "Category" : "category",
    "Published_at" : "01-10-2025"

}
```

Response Body Success:

```json
{
    "data" : {
        "Title" : "berita",
        "Content" : "content",
        "Category" : "category",
        "Published_at" : "01-10-2025"
    }
}
```

Response Body Error:

```json
{
    "Errors" : "Error Create News"
}
```

## Read All News

**Endpoint** : ` GET /news`

Response Body Success:

```json
{
    "data 1" : {
        "id" : "1",
        "Title" : "berita",
        "Content" : "content",
        "Category" : "category",
        "Published_at" : "01-10-2025"
    },

    "data 2" : {
        "id" : "2",
        "Title" : "berita2",
        "Content" : "content2",
        "Category" : "category2",
        "Published_at" : "01-10-2025"
    }
}
```

Response Body Error:

```json
{
    "Errors" : "Error Get Data"
}
```

## Read News ID

**Endpoint** : ` GET /news/:id`

Response Body Success:

```json
{
    "data" : {
        "id" : "1",
        "Title" : "berita",
        "Content" : "content",
        "Category" : "category",
        "Published_at" : "01-10-2025"
    },
}
```

Response Body Error:

```json
{
    "Errors" : "Error Get Data"
}
```

## Update News

**Endpoint** : ` PUT /news/:id`

Request Body : 

```json
{
    "Title" : "berita-update",
    "Content" : "content-update",
    "Category" : "category-update",
    "Published_at" : "01-10-2025"
}
```

Response Body Success:

```json
{
    "data" : {
        "id" : "1",
        "Title" : "berita-update",
        "Content" : "content-update",
        "Category" : "category-update",
        "Published_at" : "01-10-2025"
    },
}
```

Response Body Error:

```json
{
    "Errors" : "Error Update Data"
}
```
## Delete News

**Endpoint** : ` DELETE /news/:id`

Response Body Success:

```json
{
    "data" : "News Delete"
}
```

**Response Body Error**:

```json
{
  "errors": "error delete news"
}
```