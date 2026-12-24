# awsS3

> Amazon Simple Storage Service (AWS S3) basic API support.

Nim Directory · 2026-12-24 UTC · [Package page](https://nimble.eu.org/pkg/awsS3.html)

[Repository](https://github.com/ThomasTJdev/nim_awsS3) · [Manifest](https://github.com/ThomasTJdev/nim_awsS3/blob/HEAD/awsS3.nimble)

## Installation

Nimble: `nimble install awsS3` · Atlas: `atlas use awsS3`

## Metadata

- License: MIT
- Owner: ThomasTJdev
- Author: Thomas T. Jarløv (https&#58;//github.com/ThomasTJdev)
- Stable release: v3.1.0
- Latest tag: v3.2.2
- Development manifest: 3.2.2
- Requires Nim: >= 1.4.2
- Last commit date: 2025-05-09
- Stars: 14
- Documentation: unavailable

Tags: [aws](https://nimble.eu.org/categories/aws.md), [amazon](https://nimble.eu.org/categories/amazon.md), [s3](https://nimble.eu.org/categories/s3.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 1.4.2](https://nimble.eu.org/pkg/nim.md)
- [awsSigV4 >= 0.0.2](https://nimble.eu.org/pkg/awsSigV4.md)
- [awsSTS >= 2.0.3](https://nimble.eu.org/pkg/awsSTS.md)
- [jsony == 1.1.5](https://nimble.eu.org/pkg/jsony.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/awsS3/dependents.json)

## API and examples

[README examples (30)](https://nimble.eu.org/examples/awsS3.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/awsS3.json) · [versions](https://nimble.eu.org/api/v1/packages/awsS3/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/awsS3/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/awsS3/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/awsS3/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/awsS3/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=awsS3,atoz,depot,aws_sdk)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[awsS3](https://nimble.eu.org/pkg/awsS3.md) | Selected | v3.1.0 | >= 1.4.2 | MIT | 2025-05-09 | 0
[atoz](https://nimble.eu.org/pkg/atoz.md) | #aws | 2.803.0 | — | MIT | 2026-04-17 | 0
[depot](https://nimble.eu.org/pkg/depot.md) | #aws | 0.2.7 | >= 1.6.8 | MIT | 2024-01-26 | 0
[aws\_sdk](https://nimble.eu.org/pkg/aws_sdk.md) | #aws | — | >= 0.13.1 | MIT | 2018-10-18 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/ThomasTJdev/nim_awsS3/blob/HEAD/README.md)

```text
awsS3

Amazon Simple Storage Service (AWS S3) basic API support.

If you need more API's then take a look at atoz.

Procedures

The core AWS commands has two procedures - one is the raw request returning
the response, the other one is a sugar returning a assert [is is2xx] == true.

The raw request commands can be chained where the client can be reused,
e.g. the move to trash, which consists of a copyObject and a deleteObject.

All requests are performed async.

Limitations:
Spaces in keys is not supported.

TODO:

- all bucketHost should be bucketName, and when needed as a host, the
region (host) should be appended within here. In that way we would only
need to pass bucketName (shortform) around.

Example

import
  std/asyncdispatch,
  std/httpclient,
  std/os

import
  awsS3,
  awsS3/utils_async,
  awsSTS

const
  bucketHost    = "my-bucket.s3-eu-west-1.amazonaws.com"
  bucketName    = "my-bucket"
  serverRegion  = "eu-west-1"
  myAccessKey   = "AKIAEXAMPLE"
  mySecretKey   = "J98765RFGBNYT4567EXAMPLE"
  role          = "arn:aws:iam::2345676543:role/Role-S3-yeah"
  s3File        = "test/test.jpg"
  s3MoveTo      = "test2/test.jpg"
  localTestFile = "/home/username/download/myimage.jpg"
  downloadTo    = "/home/username/git/nim_awsS3/test3.jpg"


## Get creds with awsSTS package
let creds = awsSTScreate(myAccessKey, mySecretKey, serverRegion, role)

## 1) Create test file
writeFile(localTestFile, "blabla")

## 2) Put object
echo waitFor s3PutObjectIs2xx(creds, bucketHost, s3File, localTestFile)

## 3) Move object
waitFor s3MoveObject(creds, bucketHost, s3MoveTo, bucketHost, bucketName, s3File)

## 4) Get content-length
var client = newAsyncHttpClient()
let m1 = waitFor s3HeadObject(client, creds, bucketHost, s3MoveTo)
echo m1.headers["content-length"]

## 5) Get object
echo waitFor s3GetObjectIs2xx(creds, bucketHost, s3MoveTo, downloadTo)
echo fileExists(downloadTo)

## 6) Delete object
echo waitFor s3DeleteObjectIs2xx(creds, bucketHost, s3MoveTo)

Procs

s3Creds*

proc s3Creds*(accessKey, secretKey, tokenKey, region: string): AwsCreds =

This uses the nimble package awsSTS to store the credentials.

S3 Signed URL

Generate S3 presigned URL's.

API {.deprecated.}

This is the standard public API.

Use the s3SignedUrl instead.

proc s3Presigned*(accessKey, secretKey, region: string, bucketHost, key: string,
    httpMethod = HttpGet,
    contentDisposition = CDTattachment, contentDispositionName = "",
    setContentType = true, fileExt = "", expireInSec = "65", accessToken = ""
  ): string {.deprecated.} =

proc s3Presigned*(creds: AwsCreds, bucketHost, key: string,
    contentDisposition = CDTattachment, contentDispositionName = "",
    setContentType = true, fileExt = "", expireInSec = "65"
  ): string {.deprecated.} =

Raw

This exposes the internal API. It has been made public for users to skip the s3Presigned*.

proc s3SignedUrl*(
    credsAccessKey, credsSecretKey, credsRegion: string,
    bucketHost, key: string,
    httpMethod = HttpGet,
    contentDisposition = CDTignore, contentDispositionName = "",
    setContentType = true,
    fileExt = "", customQuery = "", copyObject = "", expireInSec = "65",
    accessToken = ""
  ): string =

  ## customQuery:
  ##  This is a custom defined header query. The string needs to include the format
  ##  "head1:value,head2:value" - a comma separated string with header and
  ##  value diveded by colon.
  ##
  ## copyObject:
  ##   Attach copyObject to headers

Details

Generates a S3 presigned url for sharing.

contentDisposition => sets "Content-Disposition" type (inline/attachment)
contentDispositionName => sets "Content-Disposition" name
setContentType => sets "response-content-type"
fileExt        => only if setContentType=true
                  if `fileExt = ""` then mimetype is automated
                  needs to be ".jpg" (dot before) like splitFile(f).ext


Content-Disposition type

type
  contentDisposition* = enum
    CDTinline     # Content-Disposition: inline
    CDTattachment # Content-Disposition: attachment
    CDTignore

parseReponse*

proc parseReponse*(response: AsyncResponse): (bool, HttpHeaders) =

Helper-Procedure that can be used to return true on success and the response headers.

isSuccess2xx*

[utils package - async & sync]

proc isSuccess2xx*(response: AsyncResponse): (bool) =

Helper-Procedure that can be used with the raw call for parsing the response.

s3DeleteObject

proc s3DeleteObject(client: AsyncHttpClient, creds: AwsCreds, bucketHost, key: string): Future[AsyncResponse] {.async.} =

AWS S3 API - DeleteObject

s3DeleteObjectIs2xx*

[utils package - async & sync]

proc s3DeleteObjectIs2xx*(creds: AwsCreds, bucketHost, key: string): Future[bool] {.async.} =

AWS S3 API - DeleteObject bool

s3HeadObject*

proc s3HeadObject*(client: AsyncHttpClient, creds: AwsCreds, bucketHost, key: string): Future[AsyncResponse] {.async.} =

AWS S3 API - HeadObject

Response: - result.headers["content-length"]

s3HeadObjectIs2xx*

[utils package - async & sync]

proc s3HeadObjectIs2xx*(creds: AwsCreds, bucketHost, key: string): Future[bool] {.async.} =

AWS S3 API - HeadObject bool

AWS S3 API - HeadObject is2xx is only checking the existing of the file. If the data is needed, then use the raw s3HeadObject procedure and parse the response.

s3GetObject*

proc s3GetObject*(client: AsyncHttpClient, creds: AwsCreds, bucketHost, key, downloadPath: string) {.async.} =

AWS S3 API - GetObject

downloadPath needs to full local path.

s3GetObjectIs2xx*

[utils package - async & sync]

proc s3GetObjectIs2xx*(creds: AwsCreds, bucketHost, key, downloadPath: string): Future[bool] {.async.} =

AWS S3 API - GetObject bool

AWS S3 API - GetObject is2xx returns true on downloaded file.

downloadPath needs to full local path.

s3PutObject*

proc s3PutObject*(client: AsyncHttpClient, creds: AwsCreds, bucketHost, key, localPath: string): Future[AsyncResponse]  {.async.} =

AWS S3 API - PutObject

The PutObject reads the file to memory and uploads it.

s3PutObjectIs2xx*

[utils package - async & sync]

proc s3PutObjectIs2xx*(creds: AwsCreds, bucketHost, key, localPath: string, deleteLocalFileAfter=true): Future[bool] {.async.} =

AWS S3 API - PutObject bool

This performs a PUT and uploads the file. The localPath param needs to be the full path.

The PutObject reads the file to memory and uploads it.

s3CopyObject*

proc s3CopyObject*(client: AsyncHttpClient, creds: AwsCreds, bucketHost, key, copyObject: string): Future[AsyncResponse]  {.async.} =

AWS S3 API - CopyObject

The copyObject param is the full path to the copy source, this means both the bucket and file, e.g.:

- /bucket-name/folder1/folder2/s3C3FiLXRsPXeE9TUjZGEP3RYvczCFYg.jpg
- /[BUCKET]/[KEY]


TODO:
Implement error checker. An error occured during copyObject can return a 200-response. If the error occurs during the copy operation, the error response is embedded in the 200 OK response. This means that a 200 OK response can contain either a success or an error. (https://docs.aws.amazon.com/AmazonS3/latest/API/API_CopyObject.html)

s3CopyObjectIs2xx*

[utils package - async & sync]

proc s3CopyObjectIs2xx*(client: AsyncHttpClient, creds: AwsCreds, bucketHost, key, copyObject: string): Future[bool] {.async.} =

AWS S3 API - CopyObject bool

s3MoveObject*

proc s3MoveObject*(creds: AwsCreds, bucketToHost, keyTo, bucketFromHost, bucketFromName, keyFrom: string) {.async.} =

This does a pseudo move of an object. We copy the object to the destination and then we delete the object from the original location.

bucketToHost   => Destination bucket host
keyTo          => 12/files/file.jpg
bucketFromHost => Origin bucket host
bucketFromName => Origin bucket name
keyFrom        => 24/files/old.jpg


s3MoveObjects*

[utils package - async & sync]

proc s3MoveObjects*(creds: AwsCreds, bucketHost, bucketFromHost, bucketFromName: string, keys: seq[string], waitValidate = 0, waitDelete = 0) {.async.} =

In this (plural) multiple moves are performed. The keys are identical in "from" and "to", so origin and destination are the same.

The waitValidate and waitDelete are used to wait between the validation if the file exists and delete operation.

s3TrashObject*

[utils package - async & sync]

proc s3TrashObject*(creds: AwsCreds, bucketTrashHost, bucketFromHost, bucketFromName, keyFrom: string) {.async.} =

This does a pseudo move of an object. We copy the object to the destination and then we delete the object from the original location. The destination in this particular situation - is our trash.

s3TrashObjects*

[utils package - async & sync]

proc s3TrashObjects*(creds: AwsCreds, bucketTrashHost, bucketFromHost, bucketFromName, keyFrom: seq[string], waitValidate = 0, waitDelete = 0) {.async.} =

This does a pseudo move of an object. We copy the object to the destination and then we delete the object from the original location. The destination in this particular situation - is our trash.

S3 Multipart uploads

To use multipart import it directly and compile with -d:s3multipart:

import awsS3/multipart

The upload part in src/multipart/api/uploadPart.nim contains a full example of

- abortMultipartUpload

- listMultipartUpload

- listParts

- completeMultipartUpload

- createMultipartUpload

Quick test

The multipart files contains when isMainModule which can be used to test the upload
procedures.

To test the full upload procedure: Create a file called testFile.bin with
+10MB of data, copy example.env to .env, run nimble install dotenv
and then run the following command:

nim c -d:dev -r src/multipart/api/uploadPart.nim

abordMultipartUpload

let abortMultipartUploadRequest = AbortMultipartUploadRequest(
  bucket: bucket,
  key: upload.key,
  uploadId: upload.uploadId.get()
)

try:
    var abortClient = newAsyncHttpClient()
    let abortMultipartUploadResult = await abortClient.abortMultipartUpload(credentials=credentials, bucket=bucket, region=region, args=abortMultipartUploadRequest)
    echo abortMultipartUploadResult.toJson().parseJson().pretty()
except:
    echo getCurrentExceptionMsg()



createMultipartUpload

# initiate the multipart upload
let createMultiPartUploadRequest = CreateMultipartUploadRequest(
    bucket: bucket,
    key: key,
  )

let createMultiPartUploadResult = await client.createMultipartUpload(
        credentials = credentials,
        bucket = bucket,
        region = region,
        args = createMultiPartUploadRequest
  )

completeMultipartUpload

let args = CompleteMultipartUploadRequest(
    bucket: bucket,
    key: key,
    uploadId: uploadId
)

let res = await client.completeMultipartUpload(credentials=credentials, bucket=bucket, region=region, args=args)
echo res.toJson().parseJson().pretty()



uploadPart

let uploadPartCommandRequest = UploadPartCommandRequest(
    bucket: bucket,
    key: key,
    body: body,
    partNumber: partNumber,
    uploadId: createMultiPartUploadResult.uploadId
)
let res = await client.uploadPart(
  credentials = credentials,
  bucket = bucket,
  region = region,
  args = uploadPartCommandRequest
)
echo "\n> uploadPart"
echo res.toJson().parseJson().pretty()

listMultipartUploads

let listMultipartUploadsRequest = ListMultipartUploadsRequest(
    bucket: bucket,
    prefix: some("test")
)
let listMultipartUploadsRes = await client.listMultipartUploads(credentials=credentials, bucket=bucket, region=region, args=listMultipartUploadsRequest)



listParts

let args = ListPartsRequest(
    bucket: bucket,
    key: some(key),
    uploadId: some(uploadId)
)
let result = await client.listParts(credentials=credentials, bucket=bucket, region=region, args=args)
# echo result
echo result.toJson().parseJson().pretty()
```
