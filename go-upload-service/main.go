package main

import (
    "context"
    "io"
    "log"
    "net"
    "os"

    "google.golang.org/grpc"
    pb "path/to/your/generated/package"
)

type server struct {
    pb.UnimplementedFileUploadServiceServer
}

func (s *server) UploadFile(stream pb.FileUploadService_UploadFileServer) error {
    file, err := os.Create("output_filename")
    if err != nil {
        return err
    }
    defer file.Close()

    for {
        req, err := stream.Recv()
        if err == io.EOF {
            return stream.SendAndClose(&pb.UploadStatus{
                Success: true,
                Message: "File uploaded successfully!",
            })
        }
        if err != nil {
            return err
        }

        _, writeErr := file.Write(req.Data)
        if writeErr != nil {
            return writeErr
        }
    }
}

func main() {
    lis, err := net.Listen("tcp", ":50051")
    if err != nil {
        log.Fatalf("failed to listen: %v", err)
    }
    s := grpc.NewServer()
    pb.RegisterFileUploadServiceServer(s, &server{})
    if err := s.Serve(lis); err != nil {
        log.Fatalf("failed to serve: %v", err)
    }
}
