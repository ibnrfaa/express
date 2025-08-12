# Announcement API Spec

## Create Announcement

**Endpoint** : ` POST /announcement`

Request Body : 

```json
{
    "Title" : "Announcement",
    "Content" : "content",
    "Category" : "category",
    "Published_at" : "01-10-2025"

}
```

Response Body Success:

```json
{
    "data" : {
        "Title" : "Announcement",
        "Content" : "content",
        "Category" : "category",
        "Published_at" : "01-10-2025"
    }
}
```

Response Body Error:

```json
{
    "Errors" : "Error Create Data"
}
```

## Read All Announcement

**Endpoint** : ` GET /announcement`

Response Body Success:

```json
{
    "data 1" : {
        "id" : "1",
        "Title" : "announcement",
        "Content" : "content",
        "Category" : "category",
        "Published_at" : "01-10-2025"
    },

    "data 2" : {
        "id" : "2",
        "Title" : "announcement2",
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

## Read Announcement ID

**Endpoint** : ` GET /announcement/:id`

Response Body Success:

```json
{
    "data" : {
        "id" : "1",
        "Title" : "announcement",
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

**Endpoint** : ` PUT /announcement/:id`

Request Body : 

```json
{
    "Title" : "Announcement-update",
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
        "Title" : "Announcement-update",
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
## Delete Announcement

**Endpoint** : ` DELETE /nnouncement/:id`

Response Body Success:

```json
{
    "data" : "Announcement Delete"
}
```

**Response Body Error**:

```json
{
  "errors": "error delete Announcement"
}
```