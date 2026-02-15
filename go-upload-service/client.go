package main

import (
    "context"
    "io"
    "log"
    "os"

    "google.golang.org/grpc"
    pb "path/to/your/generated/package"
)

func main() {
    conn, err := grpc.Dial(":50051", grpc.WithInsecure(), grpc.WithBlock())
    if err != nil {
        log.Fatalf("did not connect: %v", err)
    }
    defer conn.Close()
    c := pb.NewFileUploadServiceClient(conn)

    file, err := os.Open("file_to_upload")
    if err != nil {
        log.Fatalf("could not open file: %v", err)
    }
    defer file.Close()

    stream, err := c.UploadFile(context.Background())
    if err != nil {
        log.Fatalf("could not upload file: %v", err)
    }

    buf := make([]byte, 1024)
    for {
        n, err := file.Read(buf)
        if err == io.EOF {
            break
        }
        if err != nil {
            log.Fatalf("could not read file: %v", err)
        }

        if err := stream.Send(&pb.FileRequest{
            Filename: "file_to_upload",
            Data:     buf[:n],
        }); err != nil {
            log.Fatalf("could not send chunk to server: %v", err)
        }
    }

    res, err := stream.CloseAndRecv()
    if err != nil {
        log.Fatalf("could not receive response: %v", err)
    }
    log.Printf("Upload status: %s", res.Message)
}
